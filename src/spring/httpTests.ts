/**
 * SPRING PART · Tests the learners write themselves
 *
 * The learner's file is `.http` notation: requests with expected answers. It runs against the correct
 * API and against versions with one bug each (mutation testing): good tests are green with the first
 * and turn red with every other one.
 */

import { springStart, type Language } from './index'
import { check, parseHttp, requestText } from './http'

export type HttpTestStep = {
  text: string
  line: number
  status: number
  /** null: nothing was expected - the request only prepares the next ones. */
  ok: boolean | null
  message: string
}
export type HttpTestReport = {
  steps: HttpTestStep[]
  /** Set if the application did not start. */
  error: string | null
  /** At least one expectation, and all of them hold. */
  passed: boolean
}

type Options = { language?: Language; properties?: string }

export function runHttpTests(tests: string, api: string, options: Options = {}): HttpTestReport {
  const language = options.language ?? 'de'
  const { server, lines } = springStart(api, options)
  if (!server) {
    const text = lines.filter((l) => l.type === 'exception' || l.type === 'error').map((l) => l.text)
    return { steps: [], error: text.join('\n') || 'APPLICATION FAILED TO START', passed: false }
  }
  // One application for the whole file: later requests see what earlier ones created.
  const steps = parseHttp(tests).map(({ request, expectation, line }): HttpTestStep => {
    const { response } = server.send(request)
    const mismatch = expectation ? check(response, expectation) : null
    return { text: requestText(request), line, status: response.status, ok: expectation ? !mismatch : null, message: mismatch?.[language] ?? '' }
  })
  const checked = steps.filter((s) => s.ok !== null)
  return { steps, error: null, passed: checked.length > 0 && checked.every((s) => s.ok) }
}

/** Which of the faulty versions do the tests notice? A version that no longer starts counts as noticed. */
export function detectsBugs(tests: string, variants: { code: string }[], options: Options = {}): boolean[] {
  return variants.map((variant) => !runHttpTests(tests, variant.code, options).passed)
}

/** For the self-test: the solution is green and finds every bug, the start code does not. */
export function checkHttpExercise(
  exercise: { code: string; solution: string; api: string; properties?: string; variants: { name: { de: string }; code: string }[] },
): string | null {
  const options = { language: 'de' as const, properties: exercise.properties }
  const solution = runHttpTests(exercise.solution, exercise.api, options)
  if (solution.error) return 'the API does not start: ' + solution.error
  const wrong = solution.steps.find((s) => s.ok === false)
  if (wrong) return `solution fails: line ${wrong.line}, ${wrong.text}: ${wrong.message}`
  if (!solution.passed) return 'the solution expects nothing'
  // A bug that keeps the application from starting would be found by any test - nothing to learn from it.
  for (const variant of exercise.variants) {
    const run = runHttpTests(exercise.solution, variant.code, options)
    if (run.error) return `“${variant.name.de}” does not start: ${run.error}`
    if (run.passed) return `the solution does not notice “${variant.name.de}”`
  }
  const start = runHttpTests(exercise.code, exercise.api, options)
  if (start.passed && detectsBugs(exercise.code, exercise.variants, options).every(Boolean)) return 'the start code already finds every bug'
  return null
}
