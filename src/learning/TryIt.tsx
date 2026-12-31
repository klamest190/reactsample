import { lazy, Suspense, type ReactNode, type Ref } from 'react'
import { useTexte, type Zweisprachig } from '../i18n/LanguageContext'
import type { ProjectId } from '../docker/projects'
import type { SqlTest } from '../sql/check'
import type { EditorControl } from './CodeEditor'
import type { DockerTest, ReactTest, SpringTestSpec, Test } from './jsSandbox'
import type { ProjectFile } from './reactCompile'
import type { TypeTest } from './tsRunner'
import { TryItJava } from './TryItJava'
import { TryItJs } from './TryItJs'
import { TryItReact } from './TryItReact'
import { TryItTest } from './TryItTest'

// Part 8 - loaded only when such an editor appears (they bring the Spring runtime and the Docker simulator).
const TryItSpring = lazy(() => import('./TryItSpring').then((m) => ({ default: m.TryItSpring })))
// Part 12 - the learners test an API, on the Spring runtime as well.
const TryItHttp = lazy(() => import('./TryItHttp').then((m) => ({ default: m.TryItHttp })))
const TryItDocker = lazy(() => import('./TryItDocker').then((m) => ({ default: m.TryItDocker })))
// Part 9 - brings PostgreSQL (PGlite) along, see src/sql/.
const TryItSql = lazy(() => import('./TryItSql').then((m) => ({ default: m.TryItSql })))
// Part 13 - real Python (Pyodide) in a worker, see src/python/.
const TryItPython = lazy(() => import('./TryItPython').then((m) => ({ default: m.TryItPython })))

/**
 * "Probier's selbst" - ein Editor mit Ausführen-Knopf.
 *
 *   <TryIt id="…" code={…} />                  JavaScript, Ausgabe = Konsole
 *   <TryIt id="…" code={…} tests={[…]} />      JavaScript-Übung mit automatischer Prüfung
 *   <TryIt id="…" code={…} vorschau />         JavaScript mit sichtbarem <div id="app">
 *   <TryIt id="…" code={…} modus="ts" />       TypeScript mit Konsole und Typprüfung (Teil 2), siehe tsLauf.ts
 *   <TryIt id="…" code={…} modus="react" />    JSX, gerendert wird die Komponente App
 *   <TryIt id="…" code={…} modus="react" typen />  TSX mit echter Typprüfung
 *   <TryIt id="…" code={…} modus="test" />     Eigene Tests (Vitest + Testing Library), siehe testLauf.ts
 *   <TryIt id="…" code={…} modus="java" />     Java, ausgeführt von src/java/ (Teil 7)
 *   <TryIt id="…" code={…} modus="spring" />   Spring Boot on top of the Java runtime, see src/spring/ (part 8)
 *   <TryIt id="…" code={…} modus="dockerfile" />  a simulated docker build, see src/docker/ (part 8)
 *   <TryIt id="…" code={…} modus="compose" />  a simulated docker compose up (part 8)
 *   <TryIt id="…" code={…} modus="sql" />      real PostgreSQL on the example database, see src/sql/ (part 9)
 *   <TryIt id="…" code={…} mode="python" />    real Python with NumPy, see src/python/ (part 13)
 *
 * Der Code wird pro `id` im localStorage gespeichert, damit Eingaben einen
 * Kapitelwechsel überleben.
 */

export type CommonProps = {
  /** Eindeutig im ganzen Kurs - Schlüssel für den gespeicherten Code. */
  id: string
  title?: string
  /** Aufgabenstellung über dem Editor. */
  task?: ReactNode
  code: string
  solution?: string
  /** Gestufte Tipps, die nacheinander vor der Musterlösung aufgedeckt werden können. */
  hints?: { de: string[]; en: string[] }
  /** Playground: Zugriff auf den Editor von außen (Bausteine einfügen), eigene Überschrift, größerer Editor. */
  editorRef?: Ref<EditorControl>
  heading?: string
  maxLines?: number
  /**
   * Playground: workspace layout with Monaco, output in tabs and a status bar.
   * Off in the chapters - there the editor sits in the text flow and Monaco would be too heavy.
   */
  workspace?: boolean
}

export type JsProps = CommonProps & {
  /** 'ts': Typen werden vor dem Ausführen entfernt und nebenher geprüft. */
  mode?: 'js' | 'ts'
  tests?: Test[]
  /** Nur bei 'ts': Typ-Tests einer Übung (siehe tsLauf.ts). */
  typeTests?: TypeTest[]
  /** Unsichtbarer Code, der vorher läuft (z. B. Hilfsfunktionen oder Testdaten). */
  setup?: string
  /** Zeigt das Dokument des iframes an, damit DOM-Code sichtbar wird. */
  preview?: boolean
}

export type ReactProps = CommonProps & {
  mode: 'react'
  /** Automatische Prüfung, siehe reactTests.ts */
  tests?: ReactTest[]
  /** TypeScript: zusätzlich echte Typprüfung (siehe typpruefung.ts). Bei Übungen zählt „keine Typfehler“ als Test. */
  typed?: boolean
}

export type TestProps = CommonProps & {
  mode: 'test'
  /** Dateien, die der Testcode importieren kann (z. B. die Komponente) - werden nur lesbar angezeigt. */
  files?: ProjectFile[]
  /** Übung: fehlerhafte Fassungen der Dateien. Die Tests der Lernenden müssen jede davon erkennen. */
  variants?: { name: Zweisprachig; files: ProjectFile[] }[]
}

export type JavaProps = CommonProps & {
  mode: 'java'
  /** Wie bei JS: ein Ausdruck, der nach `main` ausgewertet wird - nur eben in Java. */
  tests?: Test[]
  /** Unsichtbare Hilfsklassen, die hinter den Code gehängt werden (für Tests). */
  setup?: string
}

export type SpringProps = CommonProps & {
  mode: 'spring'
  /** Requests in `.http` notation, optionally with `→ status body` - see src/spring/http.ts. */
  tests?: SpringTestSpec[]
  /** application.properties - shown as a second, editable file. */
  properties?: string
  /** Requests sent automatically after every start (`.http` notation). */
  requests?: string
}

type DockerBase = CommonProps & {
  tests?: DockerTest[]
  /** Which course project is the build context (Dockerfile only). */
  project?: ProjectId
  /** Content of .dockerignore - editable next to the Dockerfile. */
  ignore?: string
}
// Two types instead of `modus: 'dockerfile' | 'compose'` - so TypeScript can tell all modes apart.
export type DockerProps = (DockerBase & { mode: 'dockerfile' }) | (DockerBase & { mode: 'compose' })

export type SqlProps = CommonProps & {
  mode: 'sql'
  /** Compared with the result of the solution - see src/sql/check.ts. */
  tests?: SqlTest[]
}

export type PythonProps = CommonProps & {
  mode: 'python'
  /** Python expressions, evaluated after the program. Also available: `output` (what was printed) and `source`. */
  tests?: Test[]
  /** Hidden code that runs before the program, in the same module. */
  setup?: string
}

export type HttpTestProps = CommonProps & {
  mode: 'http'
  /** The API under test (Java), shown read-only, and its application.properties. */
  api: string
  properties?: string
  /** Faulty versions of the API. The learner's tests have to notice every one of them. */
  variants: { name: Zweisprachig; code: string }[]
}

/** Die Props aller Modi - `modus` entscheidet, welcher Editor erscheint. */
export type TryItProps = JsProps | ReactProps | TestProps | JavaProps | SpringProps | DockerProps | SqlProps | PythonProps | HttpTestProps

export function TryIt(props: TryItProps) {
  if (props.mode === 'react') return <TryItReact {...props} />
  if (props.mode === 'test') return <TryItTest {...props} />
  if (props.mode === 'java') return <TryItJava {...props} />
  if (props.mode === 'spring') return <Suspense fallback={<Loading />}><TryItSpring {...props} /></Suspense>
  if (props.mode === 'http') return <Suspense fallback={<Loading />}><TryItHttp {...props} /></Suspense>
  if (props.mode === 'dockerfile' || props.mode === 'compose') return <Suspense fallback={<Loading />}><TryItDocker {...props} /></Suspense>
  if (props.mode === 'sql') return <Suspense fallback={<Loading />}><TryItSql {...props} /></Suspense>
  if (props.mode === 'python') return <Suspense fallback={<Loading />}><TryItPython {...props} /></Suspense>
  return <TryItJs {...props} />
}

/** Placeholder while an editor of part 8, 9 or 13 is loading. */
function Loading() {
  const t = useTexte()
  return <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">{t.laeuft}</div>
}
