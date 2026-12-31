import type { IconName } from './Icon'

/**
 * The sign of each course (catalogue, course page, lesson navigation, playground).
 *
 * `kuerzel` instead of an icon for the languages people know by their abbreviation (JS, TS, PY).
 * All tiles are neutral: the accent colour is reserved for actions, position and progress.
 */
export const TEIL_STIL: Record<string, { icon: IconName; kuerzel?: string }> = {
  javascript: { icon: 'code', kuerzel: 'JS' },
  typescript: { icon: 'schild', kuerzel: 'TS' },
  react: { icon: 'atom' },
  hooks: { icon: 'angelhaken' },
  praxis: { icon: 'werkzeug' },
  projekt: { icon: 'checkliste' },
  java: { icon: 'tasse' },
  backend: { icon: 'server' },
  sql: { icon: 'datenbank' },
  'api-projekt': { icon: 'checkliste' },
  claude: { icon: 'terminal' },
  'claude-advanced': { icon: 'puzzle' },
  python: { icon: 'code', kuerzel: 'PY' },
}
