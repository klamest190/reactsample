import { LEVELS, type Stufe } from '../course/exercises/types'
import { useTexte } from '../i18n/LanguageContext'

/**
 * Level of an exercise: its name and one to four bars. Neutral - colour would
 * suggest right and wrong. `compact`: on phones only the bars are visible.
 */
export function LevelBadge({ level, compact = false }: { level: Stufe; compact?: boolean }) {
  const t = useTexte()
  const height = LEVELS.indexOf(level) + 1
  return (
    <span className="inline-flex shrink-0 items-center gap-2 text-sm whitespace-nowrap text-slate-600 dark:text-slate-400">
      <span aria-hidden className="flex h-3 items-end gap-0.5">
        {['h-1', 'h-1.5', 'h-2', 'h-3'].map((bar, i) => (
          <span key={bar} className={`w-1 rounded-[1px] ${bar} ${i < height ? 'bg-slate-600 dark:bg-slate-300' : 'bg-slate-300 dark:bg-slate-700'}`} />
        ))}
      </span>
      <span className={compact ? 'max-sm:sr-only' : undefined}>{t.stufen[level]}</span>
    </span>
  )
}
