import type { ReactNode } from 'react'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { alleKapitel, isProjectPart } from '../course/course'

/**
 * Link auf ein anderes Kapitel - per id oder Nummer ("1.6").
 * Ohne children wird „Kapitel 1.6“ bzw. „chapter 1.6“ angezeigt, der volle Titel steht im Tooltip.
 */
export function Verweis({ id, nr, children }: { id?: string; nr?: string; children?: ReactNode }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const kapitel = alleKapitel.find((k) => k.id === id || k.nummer === nr)
  if (!kapitel) return <>{children ?? nr ?? id}</>

  return (
    <a
      href={'#/' + kapitel.id}
      title={`${kapitel.nummer} ${kapitel.titel[sprache]}`}
      className="text-brand-700 underline decoration-brand-300 decoration-dotted underline-offset-2 hover:decoration-solid dark:text-brand-400"
    >
      {children ??
        (isProjectPart(kapitel.teil.id)
          ? `${t.projekte[kapitel.teil.id].name}, ${t.schrittNr(kapitel.teil.kapitel.findIndex((k) => k.id === kapitel.id) + 1)}`
          : `${t.kapitelKlein} ${kapitel.nummer}`)}
    </a>
  )
}

/** Kleiner Chip mit Nummer und Titel - für „Baut auf“ und „Wird gebraucht in“. */
export function KapitelChip({ id }: { id: string }) {
  const { sprache } = useSprache()
  const kapitel = alleKapitel.find((k) => k.id === id)
  if (!kapitel) return null
  return (
    <a
      href={'#/' + kapitel.id}
      className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-2 py-0.5 text-xs text-slate-700 transition pointer-coarse:relative pointer-coarse:my-1.5 pointer-coarse:min-h-8 pointer-coarse:px-3 pointer-coarse:text-sm pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5 hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-brand-400"
    >
      <span className="text-slate-500 tabular-nums dark:text-slate-400">{kapitel.nummer}</span>
      {kapitel.titel[sprache]}
    </a>
  )
}
