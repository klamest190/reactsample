import { alleKapitel } from '../course/course'
import { useTheme } from '../context/ThemeContext'
import { useSprache, useTexte, type Sprache } from '../i18n/LanguageContext'
import { Icon, Logo } from './Icon'
import { ProgressBar } from './ProgressMark'
import { TOUCH_TARGET } from './Ui'

export type Area = 'courses' | 'exercises' | 'playground' | 'glossary'

/** Square icon button of the header. */
const ICON_BUTTON =
  TOUCH_TARGET + ' flex size-8 shrink-0 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'

/**
 * The bar every page shares: the four areas of the app, search, total progress, language, colour
 * scheme. On phones the areas stand in a row of their own below the
 * bar - always visible, no menu to open; only the bar itself sticks.
 */
export function Header({ area, completed, openSearch }: { area: Area; completed: number; openSearch: () => void }) {
  const { theme, toggleTheme } = useTheme()
  const { sprache, setSprache } = useSprache()
  const t = useTexte()

  const areas: { id: Area; href: string; label: string }[] = [
    { id: 'courses', href: '#', label: t.kurse },
    { id: 'exercises', href: '#/uebungen', label: t.uebungenTitel },
    { id: 'playground', href: '#/playground', label: t.playground },
    { id: 'glossary', href: '#/glossar', label: t.glossar },
  ]
  const links = (className: string) =>
    areas.map((a) => (
      <a
        key={a.id}
        href={a.href}
        aria-current={a.id === area ? 'page' : undefined}
        className={`flex items-center border-b-2 text-sm font-medium transition ${className} ${
          a.id === area ? 'border-brand-600 text-slate-950 dark:border-brand-400 dark:text-white' : 'border-transparent text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
        }`}
      >
        {a.label}
      </a>
    ))

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="flex h-14 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex min-w-0 items-center gap-2.5 rounded-lg text-base font-bold tracking-tight sm:shrink-0">
            <Logo className="size-8" />
            <span className="truncate">{t.appTitel}</span>
          </a>

          <nav aria-label={t.hauptnavigation} className="ml-6 hidden h-full gap-6 md:flex">
            {links('h-full pt-0.5')}
          </nav>

          <button
            onClick={openSearch}
            className="ml-auto hidden h-9 w-56 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm text-slate-600 transition hover:border-slate-500 dark:border-slate-700 dark:text-slate-300 xl:flex"
          >
            <Icon name="suche" className="size-4" />
            <span className="flex-1 text-left">{t.sucheOeffnen}</span>
            <kbd className="font-sans text-xs">{t.strg} K</kbd>
          </button>
          <button onClick={openSearch} className={`${ICON_BUTTON} ml-auto xl:hidden`} aria-label={t.suche}>
            <Icon name="suche" className="size-4.5" />
          </button>

          <div className="hidden w-32 items-center gap-2.5 sm:flex" title={t.lernfortschritt}>
            <span className="flex-1">
              <ProgressBar done={completed} total={alleKapitel.length} label={t.lernfortschritt} />
            </span>
            <span className="text-xs text-slate-600 tabular-nums dark:text-slate-300">
              {completed}/{alleKapitel.length}
            </span>
          </div>

          <div role="group" aria-label={t.spracheWaehlen} className="flex shrink-0 text-xs font-semibold">
            {(['de', 'en'] as Sprache[]).map((s) => (
              <button
                key={s}
                onClick={() => setSprache(s)}
                aria-pressed={sprache === s}
                lang={s}
                className={`relative h-8 rounded-lg px-2.5 uppercase transition pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-2 ${
                  sprache === s ? 'bg-slate-200 text-slate-950 dark:bg-slate-700 dark:text-white' : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <button onClick={toggleTheme} className={ICON_BUTTON} aria-label={t.farbschemaUmschalten}>
            <Icon name={theme === 'dark' ? 'sonne' : 'mond'} className="size-4.5" />
          </button>
        </div>
      </header>

      <nav aria-label={t.hauptnavigation} className="flex justify-between border-b border-slate-200 bg-white px-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
        {links('min-h-11')}
      </nav>
    </>
  )
}
