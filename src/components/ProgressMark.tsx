import { Icon } from './Icon'
import type { ProgressState } from './progressState'

/**
 * The one sign for progress in the whole app (course page, lesson navigation, catalogue):
 * open = ring, started = half-filled ring, done = filled with a check. Always in the accent
 * colour - green stays reserved for code that ran and tests that passed.
 *
 * Decorative: the text next to it has to say the state for screen readers.
 */
export function ProgressMark({ state, current = false }: { state: ProgressState; current?: boolean }) {
  if (state === 'done') {
    return (
      <span aria-hidden data-progress="done" className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
        <Icon name="haken" className="size-3" />
      </span>
    )
  }
  return (
    <span
      aria-hidden
      data-progress={state}
      className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
        current || state === 'started' ? 'border-brand-600 dark:border-brand-400' : 'border-slate-300 dark:border-slate-600'
      }`}
    >
      {(current || state === 'started') && <span className="size-2 rounded-full bg-brand-600 dark:bg-brand-400" />}
    </span>
  )
}

/** Progress of a course as a bar. `onDark`: on the navy band, whatever the colour scheme. */
export function ProgressBar({ done, total, label, onDark = false }: { done: number; total: number; label: string; onDark?: boolean }) {
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuenow={done}
      aria-valuemin={0}
      aria-valuemax={total}
      className={`block h-1.5 overflow-hidden rounded-full ${onDark ? 'bg-slate-700' : 'bg-slate-200 dark:bg-slate-700'}`}
    >
      <span
        className={`block h-full rounded-full transition-[width] duration-300 ${onDark ? 'bg-brand-400' : 'bg-brand-600 dark:bg-brand-400'}`}
        style={{ width: `${total ? (done / total) * 100 : 0}%` }}
      />
    </span>
  )
}
