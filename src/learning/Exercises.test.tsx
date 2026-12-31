import { act, fireEvent, screen } from '@testing-library/react'
import { Suspense } from 'react'
import { beforeEach, describe, expect, it } from 'vitest'

import { uebungenFuer } from '../course/exercises'
import type { Vorhersage } from '../course/exercises/types'
import { renderInApp } from '../test/render'
import { ExercisesSection } from './Exercises'

const saved = () => JSON.parse(localStorage.getItem('lernpfad-uebungen') ?? '[]') as string[]

beforeEach(() => localStorage.clear())

describe('prediction exercises', () => {
  it('count as solved only after the right answer', async () => {
    const prediction = (await uebungenFuer('js-variablen')).find((e): e is Vorhersage => e.stufe === 'vorhersage')!
    const id = 'uebung-' + prediction.id
    await act(async () => {
      renderInApp(
        <Suspense fallback="loading">
          <ExercisesSection chapterId="js-variablen" />
        </Suspense>,
      )
    })
    const answers = Array.isArray(prediction.antworten) ? prediction.antworten : prediction.antworten.en
    const wrong = answers.findIndex((_, i) => i !== prediction.richtig)

    // jsdom has no scrollIntoView, so the card is opened by hand instead of by a link target.
    fireEvent.click(await screen.findByText(prediction.titel.en))
    fireEvent.click(screen.getByRole('button', { name: answers[wrong] }))
    expect(saved()).not.toContain(id)

    fireEvent.click(screen.getByRole('button', { name: /again/i }))
    fireEvent.click(screen.getByRole('button', { name: answers[prediction.richtig] }))
    expect(saved()).toContain(id)
  }, 30000)
})
