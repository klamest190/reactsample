import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { renderInApp } from '../test/render'
import { Seitenleiste } from './Sidebar'

const renderSidebar = (route: string, erledigt: string[] = []) =>
  renderInApp(
    <Seitenleiste
      route={route}
      erledigt={erledigt}
      offen={false}
      schliessen={() => {}}
      sucheOeffnen={() => {}}
      collapsed={false}
      onToggle={() => {}}
    />,
  )
const current = () => screen.queryAllByRole('link', { current: 'page' }).map((link) => link.getAttribute('href'))

beforeEach(() => localStorage.clear())

describe('sidebar', () => {
  it('marks the current chapter and opens its part', () => {
    renderSidebar('hooks-usestate')
    expect(current()).toEqual(['#/hooks-usestate'])
  })

  it('keeps the current chapter after a jump to one of its sections', () => {
    renderSidebar('hooks-usestate/abschnitt-3')
    expect(current()).toEqual(['#/hooks-usestate'])
  })

  it('marks glossary and playground with a target inside the page', () => {
    const { unmount } = renderSidebar('glossar/closure')
    expect(current()).toEqual(['#/glossar'])
    unmount()
    renderSidebar('playground/react')
    expect(current()).toEqual(['#/playground'])
  })

  it('marks the current chapter in the colour of its line', () => {
    renderSidebar('java-klassen')
    expect(screen.getByRole('link', { current: 'page' }).className).toContain('border-backend-500')
  })
})
