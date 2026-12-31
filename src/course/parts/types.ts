import { lazy, type ComponentType } from 'react'
import type { Zweisprachig } from '../../i18n/LanguageContext'

/**
 * Types of the course structure and the lazy loader for chapters - shared by kurs.ts and the
 * part files next to this one (one file per part).
 */

/**
 * Jedes Kapitel wird erst geladen, wenn man es öffnet (Code-Splitting, siehe Kapitel 4.8).
 * lazy() erwartet einen default-Export - die Kapitel exportieren aber benannt,
 * deshalb wird der Export hier umverpackt.
 */
export function laden<M extends Record<string, ComponentType>>(importieren: () => Promise<M>, name: keyof M) {
  return lazy(() => importieren().then((modul) => ({ default: modul[name] })))
}

export type Kapitel = {
  /** Sprachneutral - steht in der URL und im gespeicherten Fortschritt. */
  id: string
  titel: Zweisprachig
  /** Ein Satz: worum geht es? */
  kurz: Zweisprachig
  /** Geschätzte Minuten inkl. Übungen. */
  dauer: number
  lernziele: Zweisprachig<string[]>
  Komponente: Zweisprachig<ComponentType>
  /** Kapitel, deren Wissen hier vorausgesetzt wird (der rote Faden). */
  grundlagen?: string[]
  /** Zusätzliche Suchbegriffe (Hook-Namen, englische Fachbegriffe …). */
  stichworte?: string[]
}

export type Bereich = 'frontend' | 'backend' | 'tools'

/** Parts that are a project: they have an overview page, and its route is the id of the part. */
export const PROJECT_PARTS = ['projekt', 'api-projekt'] as const
export type ProjectPartId = (typeof PROJECT_PARTS)[number]
export const isProjectPart = (id: string): id is ProjectPartId => (PROJECT_PARTS as readonly string[]).includes(id)

export type Teil = {
  id: string
  nummer: number
  titel: Zweisprachig
  kurztitel: Zweisprachig
  /** Frontend (Browser) oder Backend (Server) - the catalogue on the start page is grouped by it. */
  bereich: Bereich
  /** false: the part has no playground (Claude Code practises in its own terminal) - the chapter page links none. */
  playground?: false
  beschreibung: Zweisprachig
  kapitel: Kapitel[]
}
