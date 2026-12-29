/**
 * Part 12 (the API project) without a browser: every step's solution passes its tests, its start code
 * does not - and in the "write your own tests" step the sample tests notice every planted bug.
 */
import { describe, expect, it } from 'vitest'

import { alleKapitel } from '../course/course'
import { localGuide } from '../course/apiProject/guideSteps'
import { apiSteps } from '../course/apiProject/meta'
import { apiStepContents } from '../course/apiProject/steps'
import { checkJavaExample } from '../java/contents'
import { springCheck } from '../spring'
import { checkProjectStep } from './projectSteps'

const ids = apiSteps.map((s) => s.id)
const chapterIds = new Set(alleKapitel.map((k) => k.id))

it('has contents for exactly the steps of the list', () => {
  expect(Object.keys(apiStepContents).sort()).toEqual([...ids].sort())
})

describe('steps', () => {
  it.each(ids)('%s: the solution passes, the start code does not', (id) => {
    expect(checkProjectStep(id, apiSteps, apiStepContents)).toBeNull()
  })

  it.each(ids)('%s: texts in both languages have the same shape and valid links', (id) => {
    const { einleitung, anforderungen, hints } = apiStepContents[id]
    expect(anforderungen.en).toHaveLength(anforderungen.de.length)
    expect(hints.en).toHaveLength(hints.de.length)
    expect(einleitung.en.split('\n\n')).toHaveLength(einleitung.de.split('\n\n').length)
    const links = [...JSON.stringify([einleitung, anforderungen, hints, localGuide]).matchAll(/\[\[([\w-]+)\]\]/g)].map((m) => m[1])
    expect(links.filter((link) => !chapterIds.has(link))).toEqual([])
  })

  it.each(ids)('%s: the start code shows no red lines', (id) => {
    const step = apiStepContents[id]
    if (step.start === undefined) return
    if (step.mode === 'spring') expect(springCheck(step.start, 'en')).toEqual([])
    if (step.mode === 'java') expect(checkJavaExample('', { code: step.start }).message).toBe('')
  })
})
