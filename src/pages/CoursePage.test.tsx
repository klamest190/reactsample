import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { alleKapitel, kurs } from '../course/course'
import { renderInApp } from '../test/render'
import { CoursePage } from './CoursePage'

const renderCourse = (id: string, completed: string[] = []) =>
  renderInApp(<CoursePage part={kurs.find((part) => part.id === id)!} completed={completed} />)
const steps = alleKapitel.filter((k) => k.teil.id === 'projekt').map((k) => k.id)
const states = () => [...document.querySelectorAll<HTMLElement>('main ol [data-progress], ol [data-progress]')].map((el) => el.dataset.progress)

beforeEach(() => localStorage.clear())

describe('course page', () => {
  it('starts a new course with its first chapter', () => {
    renderCourse('python')
    expect(screen.getByRole('link', { name: 'Start course' })).toHaveAttribute('href', '#/python-start')
    expect(states()).toHaveLength(alleKapitel.filter((k) => k.teil.id === 'python').length)
  })

  it('continues with the first open chapter', () => {
    renderCourse('javascript', ['js-variablen', 'js-funktionen'])
    expect(screen.getByRole('link', { name: 'Continue course' })).toHaveAttribute('href', '#/js-kontrollfluss')
    expect(states().slice(0, 4)).toEqual(['done', 'open', 'done', 'open'])
    expect(screen.getAllByText('You are here')).toHaveLength(1)
  })

  it('names the courses it builds on', () => {
    renderCourse('hooks')
    expect(screen.getByRole('link', { name: 'React' })).toHaveAttribute('href', '#/kurs/react')
  })
})

describe('project page', () => {
  it('starts with step 1 and continues with the first open step', () => {
    const { unmount } = renderCourse('projekt')
    expect(screen.getByRole('link', { name: 'Start with step 1' })).toHaveAttribute('href', '#/' + steps[0])
    unmount()
    renderCourse('projekt', [steps[0], steps[1], steps[3]])
    expect(screen.getByRole('link', { name: 'Continue with step 3' })).toHaveAttribute('href', '#/' + steps[2])
    expect(states().slice(0, 5)).toEqual(['done', 'done', 'open', 'done', 'open'])
  })

  it('has no current step when every step is done', () => {
    renderCourse('projekt', steps)
    expect(screen.queryByText('You are here')).toBeNull()
  })

  it('shows the API project with its own steps and the guide for the own computer', () => {
    const apiSteps = alleKapitel.filter((k) => k.teil.id === 'api-projekt')
    renderCourse('api-projekt', steps)
    expect(screen.getByRole('heading', { level: 1, name: 'Project: The todo API' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start with step 1' })).toHaveAttribute('href', '#/' + apiSteps[0].id)
    expect(screen.getByRole('heading', { level: 2, name: 'And now on your own computer' })).toBeInTheDocument()
  })
})
