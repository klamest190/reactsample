import { fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { alleKapitel } from '../course/course'
import { renderInApp } from '../test/render'
import { LessonBar } from './LessonBar'

const chapter = alleKapitel.find((k) => k.id === 'js-arrays')!
const steps = ['One', 'Two', 'Three'].map((titel, i) => ({ id: `abschnitt-${i + 1}`, titel }))

function renderBar(current: string | null, isDone = false) {
  const calls = { finishStep: vi.fn(), setDone: vi.fn(), navigate: vi.fn() }
  renderInApp(
    <LessonBar chapter={chapter} lesson={current ? { chapter: chapter.id, steps, current } : null} finishedSteps={[]} isDone={isDone} {...calls} />,
  )
  return calls
}

beforeEach(() => localStorage.clear())

describe('lesson bar', () => {
  it('leads to the next step and marks the one before as finished', () => {
    const { finishStep } = renderBar('abschnitt-2')
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '#/js-arrays/abschnitt-1')
    const next = screen.getByRole('link', { name: 'Next' })
    expect(next).toHaveAttribute('href', '#/js-arrays/abschnitt-3')
    fireEvent.click(next)
    expect(finishStep).toHaveBeenCalledWith('abschnitt-2')
  })

  it('goes back to the chapter before from the first step', () => {
    renderBar('abschnitt-1')
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '#/js-funktionen')
  })

  it('completes the chapter on the last step only', () => {
    const { setDone, navigate } = renderBar('abschnitt-3')
    fireEvent.click(screen.getByRole('button', { name: /Complete chapter/ }))
    expect(setDone).toHaveBeenCalledWith(true)
    expect(navigate).toHaveBeenCalledWith('js-objekte')
  })

  it('has no steps for a chapter on one page', () => {
    renderBar(null)
    expect(screen.queryByRole('progressbar')).toBeNull()
    expect(screen.getByRole('button', { name: /Complete chapter/ })).toBeInTheDocument()
  })
})
