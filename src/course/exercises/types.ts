import type { Zweisprachig } from '../../i18n/LanguageContext'
import type { DockerTest, ReactTest, SpringTestSpec, Test } from '../../learning/jsSandbox'
import type { SqlTest } from '../../sql/check'
import type { ProjectId } from '../../docker/projects'
import type { TypeTest } from '../../learning/tsRunner'
import type { HighlightMode } from '../../learning/highlight'
import type { ExerciseMode } from '../../learning/modes'

/**
 * Zusätzliche Übungen pro Kapitel - in vier Stufen:
 *
 *   vorhersage  Was gibt dieser Code aus? (Multiple Choice, trainiert das mentale Modell)
 *   fehler      Code mit einem typischen Bug finden und reparieren
 *   ergaenzen   Ein Gerüst vervollständigen
 *   frei        Nur Anforderungen und Tests
 *
 * Texte sind zweisprachig, Code ist immer Englisch. In Texten gilt eine Mini-Syntax
 * (siehe learning/Text.tsx): `code`, **fett** und [[kapitel-id]] als Link.
 */

/** The four levels, easiest first. */
export const LEVELS = ['vorhersage', 'fehler', 'ergaenzen', 'frei'] as const
export type Stufe = (typeof LEVELS)[number]

type Basis = {
  /** Kursweit eindeutig - auch Schlüssel für gespeicherten Code. */
  id: string
  titel: Zweisprachig
  /** Kapitel-ID, falls die Übung bewusst ein früheres Kapitel wiederholt. */
  wiederholung?: string
}

export type Vorhersage = Basis & {
  stufe: 'vorhersage'
  frage: Zweisprachig
  code: string
  /** Antworten sind meist Konsolenausgaben und damit sprachneutral. */
  antworten: string[] | Zweisprachig<string[]>
  richtig: number
  erklaerung: Zweisprachig
  /** Einfärbung von `code`, wenn es kein Programmcode ist (z. B. 'sql' in Teil 9). */
  hervorhebung?: HighlightMode
}

export type CodeUebung = Basis & {
  stufe: 'fehler' | 'ergaenzen' | 'frei'
  task: Zweisprachig
  mode: ExerciseMode
  code: string
  solution: string
  setup?: string
  preview?: boolean
  tests?: Test[] | ReactTest[] | SpringTestSpec[] | DockerTest[] | SqlTest[]
  /** Part 8: application.properties and requests (spring), project and .dockerignore (dockerfile). */
  properties?: string
  requests?: string
  project?: ProjectId
  ignore?: string
  /** Nur bei modus 'ts': Code, der zusammen mit der Lösung ohne Typfehler kompilieren muss (siehe tsLauf.ts). */
  typeTests?: TypeTest[]
  hints: Zweisprachig<string[]>
}

export type Uebung = Vorhersage | CodeUebung

/** Übungen je Kapitel-ID. */
export type UebungsSammlung = Record<string, Uebung[]>
