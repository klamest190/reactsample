import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { alleKapitel } from '../course/course'
import { renderInApp } from '../test/render'
import { CourseNav } from './CourseNav'

const renderNav = (id: string, completed: string[] = []) =>
  renderInApp(
    <CourseNav chapter={alleKapitel.find((k) => k.id === id)!} completed={completed} open={false} close={() => {}} collapsed={false} />,
  )

beforeEach(() => localStorage.clear())

describe('course navigation', () => {
  it('lists the chapters of this course only and marks the current one', () => {
    renderNav('hooks-usestate')
    const chapters = screen.getAllByRole('listitem').map((li) => within(li).getByRole('link').getAttribute('href'))
    expect(chapters).toEqual(alleKapitel.filter((k) => k.teil.id === 'hooks').map((k) => '#/' + k.id))
    expect(screen.getAllByRole('link', { current: 'page' }).map((a) => a.getAttribute('href'))).toEqual(['#/hooks-usestate'])
  })

  it('counts the completed chapters of the course', () => {
    renderNav('java-klassen', ['java-start', 'java-variablen', 'js-variablen'])
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')
    expect(document.querySelectorAll('[data-progress="done"]')).toHaveLength(2)
  })

  it('links to the page of the course - projects have their own route', () => {
    const { unmount } = renderNav('java-klassen')
    expect(screen.getByRole('link', { name: 'Java Fundamentals' })).toHaveAttribute('href', '#/kurs/java')
    unmount()
    renderNav(alleKapitel.find((k) => k.teil.id === 'projekt')!.id)
    expect(document.querySelector('a[href="#/projekt"]')).not.toBeNull()
  })
})
