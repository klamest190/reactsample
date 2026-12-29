import type { ReactNode } from 'react'
import type { Bereich } from '../course/course'
import { Icon } from './Icon'
import { BEREICH_STIL } from './partStyle'

export type StationState = 'open' | 'started' | 'done'

/**
 * The station of the route map - the one sign for progress in the whole app (map, sidebar,
 * learning goals, project steps): open = ring, started = ring with a core, done = filled with
 * a check, always in the colour of its line. Green stays reserved for code that ran and tests
 * that passed.
 *
 * Decorative: the text next to it has to say the state for screen readers.
 */
export function StationDot({
  area,
  state,
  size = 'large',
  here = false,
}: {
  area: Bereich
  state: StationState
  size?: 'small' | 'large'
  /** "You are here": a halo in the line colour. */
  here?: boolean
}) {
  const style = BEREICH_STIL[area]
  // [ring, check, core]
  const [ring, check, core] = {
    small: ['size-4 border-2', 'size-2.5', 'size-1.5'],
    large: ['size-6 border-4', 'size-3', 'size-2'],
  }[size]
  let content: ReactNode = null
  if (state === 'done') content = <Icon name="haken" className={check} />
  if (state === 'started') content = <span className={`rounded-full ${core} ${style.punkt}`} />

  return (
    <span
      aria-hidden
      data-station={state}
      className={`flex shrink-0 items-center justify-center rounded-full ${ring} ${style.rand} ${
        state === 'done' ? `${style.punkt} text-white` : 'bg-white dark:bg-slate-950'
      } ${here ? `ring-6 ${style.halo}` : ''}`}
    >
      {content}
    </span>
  )
}
