import type { Uebung, UebungsSammlung } from './types'

/**
 * Übungen werden pro Kursteil erst geladen, wenn ein Kapitel des Teils geöffnet wird.
 * Die Promises werden zwischengespeichert - `use(promise)` braucht bei jedem Render
 * dasselbe Promise-Objekt (siehe Kapitel 4.9).
 */
const LADER: Record<string, () => Promise<{ exercises: UebungsSammlung }>> = {
  js: () => import('./js'),
  ts: () => import('./ts'),
  java: () => import('./java'),
  // Part 8 has two chapter prefixes and one exercise file.
  spring: () => import('./backend'),
  docker: () => import('./backend'),
  sql: () => import('./sql'),
  python: () => import('./python'),
  react: () => import('./react'),
  hooks: () => import('./hooks'),
  praxis: () => import('./practice'),
}

const cache = new Map<string, Promise<Uebung[]>>()

export function uebungenFuer(kapitelId: string): Promise<Uebung[]> {
  let promise = cache.get(kapitelId)
  if (!promise) {
    const teil = kapitelId.split('-')[0]
    const lader = LADER[teil]
    promise = lader ? lader().then((modul) => modul.exercises[kapitelId] ?? []) : Promise.resolve([])
    cache.set(kapitelId, promise)
  }
  return promise
}

export type ExerciseWithChapter = { chapterId: string; exercise: Uebung }

let all: Promise<ExerciseWithChapter[]> | undefined

/** Every extra exercise of the course in chapter order - for the exercise list. Loads all collections. */
export function allExercises(chapterIds: string[]): Promise<ExerciseWithChapter[]> {
  all ??= Promise.all(chapterIds.map(async (chapterId) => (await uebungenFuer(chapterId)).map((exercise) => ({ chapterId, exercise })))).then(
    (lists) => lists.flat(),
  )
  return all
}
