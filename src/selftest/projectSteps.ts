import type { SchrittMeta } from '../course/project/meta'
import type { SchrittInhalt } from '../course/project/steps/types'
import { dockerExampleCheck } from '../docker/contents'
import { checkJavaExample } from '../java/contents'
import { springExampleCheck } from '../spring/contents'
import { checkHttpExercise } from '../spring/httpTests'

/**
 * Checks a step of the API project: the solution passes, the start code does not. A step without its
 * own start code begins with the solution of the previous step. No DOM - runs in Node and in the browser.
 * Returns what is wrong, or null.
 */
export function checkProjectStep(id: string, steps: SchrittMeta[], contents: Record<string, SchrittInhalt>): string | null {
  const step = contents[id]
  if (!step) return 'has no contents'
  const previous = steps[steps.findIndex((s) => s.id === id) - 1]
  const code = step.start ?? contents[previous?.id]?.solution
  if (code === undefined) return 'has no start code'
  const { solution } = step

  if (step.mode === 'http') return checkHttpExercise({ ...step, code })
  const result =
    step.mode === 'java'
      ? checkJavaExample(id, { code, solution, tests: step.tests, setup: step.setup })
      : step.mode === 'spring'
        ? springExampleCheck(id, { code, solution, tests: step.tests, properties: step.properties, requests: step.requests })
        : step.mode === 'compose'
          ? dockerExampleCheck(id, { code, solution, tests: step.tests }, 'compose')
          : { ok: false, message: `mode ${step.mode} needs a browser` }
  return result.ok ? null : result.message
}
