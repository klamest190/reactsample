export type ProgressState = 'open' | 'started' | 'done'

/** How far someone is through a course: nothing, something, everything. */
export const progressState = (done: number, total: number): ProgressState =>
  total > 0 && done === total ? 'done' : done > 0 ? 'started' : 'open'
