import type { Zweisprachig } from '../i18n/LanguageContext'
import type { Teil } from './parts/types'

/**
 * Long courses are divided into units - a list of 15 chapters says nothing about how they belong
 * together. A unit starts at the chapter `from` and ends before the next unit. Courses without an
 * entry are short enough for one list (React with its four chapters).
 */
type UnitStart = { from: string; title: Zweisprachig }

export const UNITS: Record<string, UnitStart[]> = {
  javascript: [
    { from: 'js-variablen', title: { de: 'Die Sprache', en: 'The language' } },
    { from: 'js-arrays', title: { de: 'Mit Daten arbeiten', en: 'Working with data' } },
    { from: 'js-async', title: { de: 'Warten, Fehler und der Browser', en: 'Waiting, errors and the browser' } },
  ],
  typescript: [
    { from: 'ts-start', title: { de: 'Typen beschreiben', en: 'Describing types' } },
    { from: 'ts-unions', title: { de: 'Typen kombinieren', en: 'Combining types' } },
    { from: 'ts-klassen', title: { de: 'TypeScript im Projekt', en: 'TypeScript in a project' } },
  ],
  hooks: [
    { from: 'hooks-usestate', title: { de: 'State, Effekte und Refs', en: 'State, effects and refs' } },
    { from: 'hooks-usememo', title: { de: 'State ordnen und teilen', en: 'Organising and sharing state' } },
    { from: 'hooks-nebenlaeufig', title: { de: 'Neuere Hooks', en: 'Newer hooks' } },
  ],
  praxis: [
    { from: 'praxis-formulare', title: { de: 'Aufgaben aus dem Alltag', en: 'Everyday tasks' } },
    { from: 'praxis-tailwind', title: { de: 'Aussehen, Typen und Qualität', en: 'Looks, types and quality' } },
    { from: 'praxis-lokal', title: { de: 'Eigene Projekte', en: 'Your own projects' } },
  ],
  projekt: [
    { from: 'projekt-1-daten', title: { de: 'Von der Funktion zur Komponente', en: 'From function to component' } },
    { from: 'projekt-6-reducer', title: { de: 'Die App ausbauen', en: 'Extending the app' } },
    { from: 'projekt-12-typescript', title: { de: 'Fertig für den Alltag', en: 'Ready for daily use' } },
  ],
  java: [
    { from: 'java-start', title: { de: 'Die Sprache', en: 'The language' } },
    { from: 'java-klassen', title: { de: 'Objekte und Sammlungen', en: 'Objects and collections' } },
  ],
  backend: [
    { from: 'spring-start', title: { de: 'Eine REST-API bauen', en: 'Building a REST API' } },
    { from: 'spring-daten', title: { de: 'Datenbank, Konfiguration und Frontend', en: 'Database, configuration and frontend' } },
    { from: 'docker-start', title: { de: 'Mit Docker ausliefern', en: 'Shipping with Docker' } },
  ],
  sql: [
    { from: 'sql-start', title: { de: 'Daten abfragen', en: 'Querying data' } },
    { from: 'sql-aendern', title: { de: 'Ändern, entwerfen, vertiefen', en: 'Changing, designing, going deeper' } },
  ],
  'api-projekt': [
    { from: 'api-1-modell', title: { de: 'Vom Modell zur Datenbank', en: 'From model to database' } },
    { from: 'api-4-validierung', title: { de: 'Regeln, Fehler und Tests', en: 'Rules, errors and tests' } },
    { from: 'api-8-compose', title: { de: 'Ausliefern und selbst bauen', en: 'Shipping and building your own' } },
  ],
  claude: [
    { from: 'claude-basics', title: { de: 'Verstehen und einrichten', en: 'Understanding and setting up' } },
    { from: 'claude-context', title: { de: 'Gut zusammenarbeiten', en: 'Working together well' } },
  ],
  'claude-advanced': [
    { from: 'claude-settings', title: { de: 'An dich anpassen', en: 'Making it yours' } },
    { from: 'claude-mcp', title: { de: 'Mit anderem verbinden', en: 'Connecting it' } },
    { from: 'claude-headless', title: { de: 'Automatisieren und absichern', en: 'Automating and securing' } },
  ],
  python: [
    { from: 'python-start', title: { de: 'Die Sprache', en: 'The language' } },
    { from: 'python-listen', title: { de: 'Daten und Programme', en: 'Data and programs' } },
    { from: 'python-numpy', title: { de: 'Rechnen und Lernen aus Daten', en: 'Computing and learning from data' } },
    { from: 'python-sprachmodelle', title: { de: 'Sprachmodelle und Agenten', en: 'Language models and agents' } },
  ],
}

export type Unit = { id: string; title?: Zweisprachig; chapterIds: string[] }

/** The chapters of a course in their units - a course without units is one unit without a title. */
export function unitsOf(part: Teil): Unit[] {
  const ids = part.kapitel.map((k) => k.id)
  const starts = UNITS[part.id]
  if (!starts) return [{ id: part.id, chapterIds: ids }]
  return starts.map(({ from, title }, i) => {
    const next = starts[i + 1]
    return { id: from, title, chapterIds: ids.slice(ids.indexOf(from), next ? ids.indexOf(next.from) : undefined) }
  })
}
