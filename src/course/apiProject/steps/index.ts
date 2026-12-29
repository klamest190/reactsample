import type { SchrittInhalt } from '../../project/steps/types'
import { basicSteps } from './basics'
import { finishSteps } from './finish'
import { ruleSteps } from './rules'

/**
 * Contents of the API project by step id (titles and prerequisites: ../meta.ts, code: ../code.ts).
 *   basics.ts  steps 1-3   rules.ts  steps 4-7   finish.ts  steps 8-9
 */
export const apiStepContents: Record<string, SchrittInhalt> = { ...basicSteps, ...ruleSteps, ...finishSteps }
