import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { Eingabe } from '../components/Ui'
import { KapitelChip } from '../components/ChapterLink'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { glossar } from '../course/glossary'
import { CodeBlock } from '../learning/CodeBlock'
import { Text } from '../learning/Text'

/**
 * Alle Begriffe alphabetisch, mit Filter und Sprungmarken A–Z.
 * `#/glossar/closure` springt direkt zu einem Eintrag (z. B. aus der Suche).
 */
export function Glossar({ ziel }: { ziel?: string }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const [filter, setFilter] = useState('')

  const sortiert = glossar.toSorted((a, b) => a.begriff.localeCompare(b.begriff, 'en', { sensitivity: 'base' }))
  const suche = filter.trim().toLowerCase()
  const sichtbar = suche
    ? sortiert.filter((e) =>
        [e.begriff, e.deutsch ?? '', e.erklaerung[sprache]].some((feld) => feld.toLowerCase().includes(suche)),
      )
    : sortiert
  const buchstaben = [...new Set(sortiert.map((e) => e.begriff[0].toUpperCase()))]

  // Zum Ziel-Eintrag scrollen, sobald er gerendert ist.
  useEffect(() => {
    if (!ziel) return
    const el = document.getElementById('glossar-' + ziel)
    el?.scrollIntoView({ block: 'start' })
    el?.focus({ preventScroll: true })
  }, [ziel])

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:ring-brand-500/20">
            <Icon name="buch" className="size-5" />
          </span>
          {t.glossarTitel}
        </h1>
        <p className="max-w-3xl text-slate-600 dark:text-slate-400">{t.glossarText}</p>
        <Eingabe
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder={t.glossarFilter}
          aria-label={t.glossarFilter}
          className="max-w-md bg-white dark:bg-slate-900"
        />
        {!suche && (
          <nav className="flex flex-wrap gap-1 text-sm" aria-label="A–Z">
            {buchstaben.map((b) => (
              <a
                key={b}
                href={'#/glossar/' + sortiert.find((e) => e.begriff[0].toUpperCase() === b)!.id}
                className="flex items-center justify-center rounded px-1.5 py-0.5 font-mono text-slate-500 pointer-coarse:size-11 hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white dark:text-slate-400"
              >
                {b}
              </a>
            ))}
          </nav>
        )}
      </header>

      {sichtbar.length === 0 && <p className="text-slate-500 dark:text-slate-400">{t.sucheKeineTreffer}</p>}

      {/* Entries separated by lines, not boxes: a list to read, on the reading width of the
          chapters. With room to spare (wide:) the code stands next to its explanation. */}
      <dl className="max-w-3xl divide-y divide-slate-200 wide:max-w-none dark:divide-slate-800">
        {sichtbar.map((eintrag) => (
          <div
            key={eintrag.id}
            id={'glossar-' + eintrag.id}
            tabIndex={-1}
            className={`scroll-mt-20 space-y-2 py-6 outline-none ${
              eintrag.id === ziel ? '-mx-4 rounded-lg bg-brand-50 px-4 dark:bg-brand-950/60' : ''
            }`}
          >
            <dt className="flex flex-wrap items-baseline gap-2">
              <span className="text-xl font-semibold">{eintrag.begriff}</span>
              {eintrag.deutsch && sprache === 'de' && (
                <span className="text-sm text-slate-500 dark:text-slate-400">{eintrag.deutsch}</span>
              )}
            </dt>
            <dd className="grid grid-cols-1 gap-3 leading-relaxed wide:grid-cols-2 wide:grid-rows-[auto_1fr] wide:gap-x-12 text-slate-700 dark:text-slate-300">
              <p className="max-w-2xl">
                <Text text={eintrag.erklaerung[sprache]} />
              </p>
              {eintrag.code && (
                <div className="min-w-0 wide:col-start-2 wide:row-span-2 wide:row-start-1">
                  <CodeBlock code={eintrag.code} language={eintrag.sprache} />
                </div>
              )}
              <div className="flex flex-wrap items-center gap-1.5 self-start">
                <span className="text-xs text-slate-500 dark:text-slate-400">{t.glossarMehr}</span>
                {eintrag.kapitel.map((id) => (
                  <KapitelChip key={id} id={id} />
                ))}
              </div>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
