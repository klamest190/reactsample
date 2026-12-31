import { act, fireEvent, screen } from '@testing-library/react'
import { Suspense } from 'react'
import { beforeEach, describe, expect, it } from 'vitest'

import { renderInApp } from '../test/render'
import { ExercisesPage } from './ExercisesPage'

const links = () => screen.getAllByRole('link').map((a) => a.getAttribute('href')!)

async function renderPage() {
  await act(async () => {
    renderInApp(
      <Suspense fallback="loading">
        <ExercisesPage />
      </Suspense>,
    )
  })
  await screen.findByRole('heading', { level: 1 }, { timeout: 20000 })
}

beforeEach(() => localStorage.clear())

describe('exercise list', () => {
  it('filters by course and leads to the exercise in its chapter', async () => {
    await renderPage()
    const all = links().length
    fireEvent.change(screen.getByRole('combobox', { name: 'Course' }), { target: { value: 'sql' } })
    expect(links().length).toBeLessThan(all)
    expect(links().every((href) => /^#\/sql-[a-z-]+\/uebung-/.test(href))).toBe(true)
  }, 30000)

  it('shows solved exercises and offers a way out of an empty result', async () => {
    localStorage.setItem('lernpfad-uebungen', JSON.stringify(['uebung-js-variablen-typeof']))
    await renderPage()
    fireEvent.change(screen.getByRole('combobox', { name: 'Status' }), { target: { value: 'solved' } })
    expect(links()).toEqual(['#/js-variablen/uebung-js-variablen-typeof'])
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzz' } })
    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }))
    expect(links().length).toBeGreaterThan(100)
  }, 30000)
})
