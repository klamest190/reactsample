import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { alleKapitel } from '../course/course'
import { renderInApp } from '../test/render'
import { ProjektUebersicht } from './ProjectOverview'

const steps = alleKapitel.filter((k) => k.teil.id === 'projekt').map((k) => k.id)
const states = () => [...document.querySelectorAll<HTMLElement>('[data-station]')].map((el) => el.dataset.station)

beforeEach(() => localStorage.clear())

describe('project overview', () => {
  it('starts with step 1', () => {
    renderInApp(<ProjektUebersicht projekt="projekt" erledigt={[]} />)
    expect(screen.getByRole('link', { name: 'Start with step 1' })).toHaveAttribute('href', '#/' + steps[0])
    expect(states()).toEqual(steps.map(() => 'open'))
  })

  it('continues with the first open step', () => {
    renderInApp(<ProjektUebersicht projekt="projekt" erledigt={[steps[0], steps[1], steps[3]]} />)
    expect(screen.getByRole('link', { name: 'Continue with step 3' })).toHaveAttribute('href', '#/' + steps[2])
    expect(states().slice(0, 5)).toEqual(['done', 'done', 'open', 'done', 'open'])
    expect(screen.getAllByText('You are here')).toHaveLength(1)
  })

  it('has no current station when every step is done', () => {
    renderInApp(<ProjektUebersicht projekt="projekt" erledigt={steps} />)
    expect(screen.queryByText('You are here')).toBeNull()
  })

  it('shows the API project with its own steps and the guide for the own computer', () => {
    const apiSteps = alleKapitel.filter((k) => k.teil.id === 'api-projekt')
    renderInApp(<ProjektUebersicht projekt="api-projekt" erledigt={steps} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Project: The todo API' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start with step 1' })).toHaveAttribute('href', '#/' + apiSteps[0].id)
    expect(states()).toHaveLength(apiSteps.length)
    expect(screen.getByRole('heading', { level: 2, name: 'And now on your own computer' })).toBeInTheDocument()
  })
})
