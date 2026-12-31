import { localized } from '../i18n/localized'
import type { CodeExample, Test } from '../learning/jsSandbox'
import { contentResult, type ContentResult } from '../selftest/results'
import type { PythonRequest, PythonRun, PythonTest } from './engine'

/**
 * Checks the Python examples of the course (browser self-test and `npm test -- python`):
 *
 *   example without tests   runs without an exception (the solution too, if there is one)
 *   exercise with tests     the solution passes all tests, the start code does NOT
 */

/** Examples that fail on purpose - with the reason. */
export const PYTHON_EXPECTED_FAILURES: Record<string, string> = {
  'python-start-fehler': 'shows a traceback (misspelled name)',
  'python-variablen-typfehler': 'text + number is a TypeError',
}

export type PythonRunner = (request: PythonRequest) => Promise<PythonRun>

/** Tests with their name in the interface language - also used by the editor. */
export const pythonTests = (tests: Test[] | undefined, language: 'de' | 'en'): PythonTest[] | undefined =>
  tests?.map((test) => ({ ...test, name: localized(test.name, language) }))

export async function pythonExampleCheck(id: string, example: CodeExample, run: PythonRunner): Promise<ContentResult> {
  const result = contentResult(id)
  const { setup } = example
  const tests = pythonTests(example.tests as Test[] | undefined, 'en')

  if (tests?.length) {
    if (!example.solution) return result('exercise with tests but without a solution')
    const solution = await run({ code: example.solution, setup, tests, language: 'en' })
    const failed = (solution.results ?? []).filter((r) => !r.ok)
    if (failed.length) return result(`solution fails: ${failed.map((r) => `${r.name}: ${r.message}`).join(' · ')}`)
    const start = await run({ code: example.code, setup, tests, language: 'en' })
    if (start.results?.every((r) => r.ok)) return result('the start code already passes all tests - nothing to practise')
    return result()
  }

  const reason = PYTHON_EXPECTED_FAILURES[id]
  const own = await run({ code: example.code, setup, language: 'en' })
  if (own.error && !reason) return result(own.error.text)
  if (!own.error && reason) return result(`should fail (${reason}), but runs`)
  if (example.solution) {
    const solution = await run({ code: example.solution, setup, language: 'en' })
    if (solution.error) return result('solution: ' + solution.error.text)
  }
  return result()
}
