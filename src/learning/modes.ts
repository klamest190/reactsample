import type { HighlightMode } from './highlight'

/**
 * Die Editor-Modi und Sprachen an einer Stelle.
 *
 * Was ein neuer Modus braucht, wird hier eingetragen - Typen der Übungen, Playgrounds
 * und des Selbsttests, das Abzeichen im Editor, die Hervorhebung und das
 * Kommentarzeichen leiten sich davon ab. Die Editoren selbst (TryIt*.tsx) und die
 * Prüfungen im Selbsttest bleiben je Modus eigener Code.
 */

/** Alle Modi von <TryIt modus="…">. */
export const MODES = ['js', 'ts', 'react', 'test', 'java', 'spring', 'dockerfile', 'compose', 'sql', 'python', 'http'] as const
export type Mode = (typeof MODES)[number]

/** Übungen: die Test-Modi (React: test, API: http) haben eine eigene Form (Varianten), die es nur im Kapitel gibt. */
export type ExerciseMode = Exclude<Mode, 'test' | 'http'>

/** Playgrounds: Docker übt man im Terminal und in den Editoren der Kapitel 8.8 bis 8.10. */
export type PlaygroundMode = Exclude<Mode, 'test' | 'http' | 'dockerfile' | 'compose'>

/** Jede Sprache eines Editors: wie sie eingefärbt wird und womit ein Zeilenkommentar beginnt. */
export const EDITOR_LANGUAGES = {
  js: { highlight: 'code', comment: '//' },
  ts: { highlight: 'code', comment: '//' },
  react: { highlight: 'code', comment: '//' },
  java: { highlight: 'code', comment: '//' },
  spring: { highlight: 'code', comment: '//' },
  docker: { highlight: 'config', comment: '#' },
  yaml: { highlight: 'config', comment: '#' },
  properties: { highlight: 'config', comment: '#' },
  http: { highlight: 'config', comment: '#' },
  sql: { highlight: 'sql', comment: '--' },
  python: { highlight: 'python', comment: '#' },
} as const satisfies Record<string, { highlight: HighlightMode; comment: string }>

export type EditorLanguage = keyof typeof EDITOR_LANGUAGES

/**
 * Die Arten der Editor-Hülle (Rahmen in TryIt.tsx): das Abzeichen oben rechts und die
 * Sprache des Editors. Eine Art ist feiner als ein Modus - React mit Typprüfung zeigt TSX.
 * Tailwind-Klassen als ganze Strings, damit der Scanner sie findet.
 */
export const KINDS = {
  JavaScript: { text: 'JS', language: 'js' },
  Java: { text: 'JAVA', language: 'java' },
  React: { text: 'JSX', language: 'react' },
  TypeScript: { text: 'TSX', language: 'react' },
  TS: { text: 'TS', language: 'ts' },
  Test: { text: 'TEST', language: 'react' },
  Spring: { text: 'SPRING', language: 'spring' },
  Docker: { text: 'DOCKERFILE', language: 'docker' },
  Compose: { text: 'COMPOSE', language: 'yaml' },
  Http: { text: 'HTTP', language: 'http' },
  SQL: { text: 'SQL', language: 'sql' },
  Python: { text: 'PYTHON', language: 'python' },
} as const satisfies Record<string, { text: string; language: EditorLanguage }>

export type Kind = keyof typeof KINDS

/** Dateien, die kein Programmcode sind: `#`-Kommentare, Schlüssel, Anweisungen (Teil 8). */
const CONFIG_TITLE = /Dockerfile|\.dockerignore|\.ya?ml$|\.properties$|\.http$|\.env$|Terminal/i
/** SQL-Skripte und psql-Sitzungen (Teil 9). */
const SQL_TITLE = /\.sql$|^SQL\b|^psql\b/i
/** Python files and snippets (part 13). */
const PYTHON_TITLE = /\.py$|^Python\b/i

/** Hervorhebung eines statischen Codeblocks nach seinem Titel (Dateiname, „Terminal“, „SQL“ …). */
export function highlightForTitle(title?: string): HighlightMode {
  if (title && SQL_TITLE.test(title)) return 'sql'
  if (title && PYTHON_TITLE.test(title)) return 'python'
  if (title && CONFIG_TITLE.test(title)) return 'config'
  return 'code'
}
