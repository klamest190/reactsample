/**
 * SPRING PART · The only door to the outside
 *
 * The app knows exactly these functions from `src/spring/`:
 *
 *   springStart(source, { language, properties })       → a running server (or why it did not start)
 *   springRun(source, { …, requests, tests })            → start + requests + tests, for examples and exercises
 *   springCheck(source, language)                         → red squiggles while typing
 *
 * `src/spring/` builds on the Java runtime (`src/java/`) and plugs its classes
 * in as an extension. It knows nothing about React - just like `src/java/`.
 *
 * What this is NOT: real Spring. There is no Tomcat, no network, no database.
 * Requests are method calls inside the browser tab, the "database" is a list
 * in memory. What IS real: the rules - which bean gets injected, which method
 * answers which URL, which status code comes back and why.
 */

import { alsJs, tiefGleich, zeigen } from '../java'
import { JavaAbort, JavaException, Scope } from '../java/interpreter'
import { JavaSyntaxError } from '../java/lexer'
import { parse } from '../java/parser'
import { checkProgram } from '../java/typeChecker'
import { find } from './annotations'
import { SpringApp, StartupFailure, type BeanInfo, type Language, type OutputLine } from './context'
import { check, parseHttp, requestText, type HttpRequest, type HttpResponse, type Mismatch } from './http'
import { springLibrary } from './library'
import { MappingError, Web, type RouteInfo } from './web'

export type { BeanInfo, Language, OutputLine, HttpRequest, HttpResponse, RouteInfo }
export { parseHttp, requestText } from './http'
export { formatJson } from './json'

export type SpringTest = {
  name: string
  /** Requests in `.http` notation, each optionally followed by `→ status body`. */
  http?: string
  /** A Java expression checked afterwards; `context` (the ApplicationContext) and `output` are available. */
  expression?: string
  expected?: unknown
  /** Settings only for this test - they win over application.properties, like command line arguments. */
  properties?: string
}

export type Exchange = { request: HttpRequest; response: HttpResponse; mismatch: Mismatch | null }
export type TestResult = { name: string; ok: boolean; message: string }

export type SpringRun = {
  lines: OutputLine[]
  exchanges: Exchange[]
  results: TestResult[] | null
  /** true if the application did not start (compile error, startup failure, crash in main). */
  failed: boolean
  server: SpringServer | null
}

type Options = { language?: Language; properties?: string }

const TEXTS = {
  de: {
    compileErrors: (n: number) => `${n} Fehler - das Programm wurde nicht gestartet.`,
    notStarted: 'main hat SpringApplication.run(…) nicht aufgerufen - es läuft kein Server, Anfragen gehen ins Leere.',
    noServer: 'Die Anwendung ist nicht gestartet - die Tests konnten nicht geprüft werden.',
    testFailed: (expected: string, got: string) => `erwartet: ${expected}, bekommen: ${got}`,
    testCrashed: (message: string) => `Fehler beim Prüfen: ${message}`,
  },
  en: {
    compileErrors: (n: number) => `${n} error(s) - the program was not started.`,
    notStarted: 'main did not call SpringApplication.run(…) - no server is running, requests go nowhere.',
    noServer: 'The application did not start - the tests could not be checked.',
    testFailed: (expected: string, got: string) => `expected: ${expected}, got: ${got}`,
    testCrashed: (message: string) => `error while checking: ${message}`,
  },
}

/** A started application. Every `send` is one HTTP request against it. */
export class SpringServer {
  readonly app: SpringApp
  private readonly web: Web

  constructor(app: SpringApp, web: Web) {
    this.app = app
    this.web = web
  }

  get port() {
    return this.app.port
  }

  send(request: HttpRequest): { response: HttpResponse; lines: OutputLine[] } {
    const before = this.app.lines.length
    let response: HttpResponse
    try {
      response = this.web.handle(request)
    } catch (error) {
      // A bug in this runtime must never take the page down - report it like a server error.
      this.app.print(String(error instanceof Error ? error.message : error), 'exception')
      response = { status: 500, headers: {}, body: { kind: 'text', text: 'Internal Server Error' }, millis: 1 }
    }
    return { response, lines: this.app.lines.slice(before) }
  }

  beans(): BeanInfo[] {
    return this.app.beans()
  }

  routes(): RouteInfo[] {
    return this.web.routeInfos()
  }
}

/** Only check, don't run - for the red squiggles, like an IDE does while typing. */
export function springCheck(source: string, language: Language = 'de'): { line: number; text: string }[] {
  try {
    const classes = springLibrary(dummyHost).classes
    return checkProgram(parse(source), classes).map((m) => ({ line: m.line, text: language === 'de' ? m.de : m.en }))
  } catch (error) {
    if (error instanceof JavaSyntaxError) return [{ line: error.line, text: error.message }]
    return []
  }
}

/** Compiles and starts the application - like `mvn spring-boot:run`. */
export function springStart(source: string, options: Options = {}): { lines: OutputLine[]; failed: boolean; server: SpringServer | null } {
  const language = options.language ?? 'de'
  const t = TEXTS[language]
  const lines: OutputLine[] = []

  // --- 1. Read -----------------------------------------------------------------------
  let program
  try {
    program = parse(source)
  } catch (error) {
    if (error instanceof JavaSyntaxError) return { lines: [{ type: 'exception', text: `Main.java:${error.line}: error: ${error.message}` }], failed: true, server: null }
    throw error
  }

  // --- 2. Compile ----------------------------------------------------------------------
  const messages = checkProgram(program, springLibrary(dummyHost).classes)
  if (messages.length) {
    for (const m of messages) {
      lines.push({ type: 'exception', text: `Main.java:${m.line}: error: ${m.en}` })
      if (language === 'de') lines.push({ type: 'info', text: '   ' + m.de })
    }
    lines.push({ type: 'warn', text: t.compileErrors(messages.length) })
    return { lines, failed: true, server: null }
  }

  // --- 3. Start ------------------------------------------------------------------------
  let app: SpringApp
  try {
    app = new SpringApp(program, options.properties ?? '', language)
  } catch (error) {
    return { lines: [{ type: 'exception', text: errorText(error, language) }], failed: true, server: null }
  }
  const web = new Web(app)
  app.onStarted = () => {
    try {
      web.build()
    } catch (error) {
      if (!(error instanceof MappingError)) throw error
      throw new StartupFailure(
        `Error creating bean with name 'requestMappingHandlerMapping': ${error.message}`,
        null,
        {
          de: 'Zwei Methoden beantworten dieselbe Kombination aus HTTP-Methode und Pfad. Jede Route darf es nur einmal geben.',
          en: 'Two methods answer the same combination of HTTP method and path. Every route may exist only once.',
        },
        error.line,
      )
    }
  }

  const mainClass = [...app.interpreter.classes.values()].find((k) => (k.methods.get('main') ?? []).some((m) => m.isStatic))
  let failed = false
  try {
    if (mainClass) {
      app.interpreter.start()
    } else {
      // Short examples may leave out main - then we start the application ourselves.
      const application = [...app.interpreter.classes.values()].find((k) => find(k.decl.annotations, 'SpringBootApplication'))
      app.run(application?.name, 1)
    }
  } catch (error) {
    failed = true
    app.interpreter.finish()
    if (error instanceof StartupFailure) reportFailure(app, error, language)
    else if (error instanceof JavaException) {
      app.print(`Exception in thread "main" ${app.interpreter.exceptionText(error.value)}`, 'exception')
      if (error.line) app.print(`   at Main.java:${error.line}`, 'info')
    } else app.print(errorText(error, language), 'exception')
  }
  app.interpreter.finish()
  app.flushOutput()

  if (!failed && !app.started) {
    app.print(t.notStarted, 'warn')
    return { lines: app.lines, failed: false, server: null }
  }
  return { lines: app.lines, failed, server: failed ? null : new SpringServer(app, web) }
}

/**
 * Start, send the example's requests, run the tests - for examples, exercises and
 * the self-test. Every test gets a FRESH application, so tests cannot influence each other.
 */
export function springRun(
  source: string,
  options: Options & { requests?: string; tests?: SpringTest[] } = {},
): SpringRun {
  const language = options.language ?? 'de'
  const started = springStart(source, options)
  const exchanges: Exchange[] = []
  if (started.server && options.requests) {
    for (const step of parseHttp(options.requests)) {
      const { response } = started.server.send(step.request)
      exchanges.push({ request: step.request, response, mismatch: step.expectation ? check(response, step.expectation) : null })
    }
  }
  const lines = started.server ? started.server.app.lines : started.lines
  const results = options.tests?.length ? options.tests.map((test) => runTest(source, test, options, language)) : null
  return { lines, exchanges, results, failed: started.failed, server: started.server }
}

function runTest(source: string, test: SpringTest, options: Options, language: Language): TestResult {
  const t = TEXTS[language]
  const result = (message = ''): TestResult => ({ name: test.name, ok: !message, message })
  let started
  try {
    started = springStart(source, test.properties ? { ...options, properties: withOverrides(options.properties, test.properties) } : options)
  } catch (error) {
    return result(t.testCrashed(errorText(error, language)))
  }
  const server = started.server
  if (!server) return result(t.noServer)

  for (const step of parseHttp(test.http ?? '')) {
    const { response } = server.send(step.request)
    if (!step.expectation) continue
    const mismatch = check(response, step.expectation)
    if (mismatch) return result(`${requestText(step.request)} → ${mismatch[language]}`)
  }

  if (test.expression) {
    const i = server.app.interpreter
    try {
      i.globalScope ??= new Scope()
      i.globalScope.declare('context', server.app.contextValue, { name: 'ApplicationContext', dimensions: 0, args: [] })
      const output = server.app.lines.filter((l) => l.type === 'log').map((l) => l.text).join('\n')
      i.globalScope.declare('output', { kind: 'string', value: output }, { name: 'String', dimensions: 0, args: [] })
      i.resetStepLimit()
      const value = alsJs(i.evaluateExpression(test.expression), i)
      const expected = test.expected === undefined ? true : test.expected
      if (!tiefGleich(value, expected)) return result(t.testFailed(zeigen(expected), zeigen(value)))
    } catch (error) {
      const text = error instanceof JavaException ? i.exceptionText(error.value) : errorText(error, language)
      return result(t.testCrashed(text))
    }
  }
  return result()
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** The settings of a test go to the end of the first document (before a `#---`), where the last value of a key wins. */
function withOverrides(properties: string | undefined, overrides: string): string {
  const [base, ...documents] = (properties ?? '').split(/^(?=[ \t]*#---[ \t]*$)/m)
  return [base + '\n' + overrides + '\n', ...documents].join('')
}

/** Spring Boot's failure report: the analysis block, or "Application run failed". */
function reportFailure(app: SpringApp, failure: StartupFailure, language: Language) {
  app.log('WARN', 'AnnotationConfigServletWebServerApplicationContext', 'Exception encountered during context initialization - cancelling refresh attempt')
  if (failure.action) {
    app.print('', 'error')
    app.print('***************************', 'error')
    app.print('APPLICATION FAILED TO START', 'error')
    app.print('***************************', 'error')
    app.print('', 'error')
    app.print('Description:', 'error')
    app.print('', 'error')
    for (const line of failure.description.split('\n')) app.print(line, 'error')
    app.print('', 'error')
    app.print('Action:', 'error')
    app.print('', 'error')
    app.print(failure.action, 'error')
  } else {
    app.log('ERROR', 'SpringApplication', 'Application run failed')
    for (const line of failure.description.split('\n')) app.print(line, 'exception')
  }
  app.print('', 'info')
  app.print(`💡 ${failure.hint[language]}${failure.line ? ` (Main.java:${failure.line})` : ''}`, 'info')
}

function errorText(error: unknown, language: Language): string {
  if (error instanceof JavaAbort) {
    const text = language === 'de' ? error.de : error.en
    return error.line ? `Main.java:${error.line}: error: ${text}` : text
  }
  if (error instanceof JavaSyntaxError) return `Main.java:${error.line}: error: ${error.message}`
  if (error instanceof RangeError) {
    return language === 'de' ? 'StackOverflowError: Eine Methode ruft sich endlos selbst auf.' : 'StackOverflowError: a method calls itself endlessly.'
  }
  return String(error instanceof Error ? error.message : error)
}

/** Only for the list of class names - these calls never happen. */
const dummyHost = {
  run: () => ({ kind: 'null' as const }),
  getBean: () => ({ kind: 'null' as const }),
  beanNames: () => [],
  property: () => undefined,
  activeProfiles: () => [],
  repositoryCall: () => undefined,
}

