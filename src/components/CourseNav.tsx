import { useEffect, useRef } from 'react'
import { courseHref, type KapitelMitTeil } from '../course/course'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { Icon, TeilSymbol } from './Icon'
import { ProgressBar, ProgressMark } from './ProgressMark'

/**
 * The content of one course next to its lessons: course, progress, all chapters. Only this course -
 * the others are one click away in the catalogue. From lg up a column on the left that can be
 * collapsed, below that an overlay opened from the lesson header.
 */
export function CourseNav({
  chapter,
  completed,
  open,
  close,
  collapsed,
}: {
  chapter: KapitelMitTeil
  completed: string[]
  /** Overlay on small screens. */
  open: boolean
  close: () => void
  /** Column on big screens. */
  collapsed: boolean
}) {
  const { sprache } = useSprache()
  const t = useTexte()
  const part = chapter.teil
  const done = part.kapitel.filter((k) => completed.includes(k.id)).length
  const current = useRef<HTMLAnchorElement>(null)

  // Long courses: bring the current chapter into view inside the list - without moving the page.
  useEffect(() => {
    const link = current.current
    const list = link?.closest('nav')
    if (link && list) list.scrollTop = Math.max(0, link.offsetTop - list.clientHeight / 2)
  }, [chapter.id, open])

  return (
    <nav
      id="kursinhalt"
      aria-label={t.kursinhalt}
      // One handler for all links: a click on one of them bubbles up to here.
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
      className={`${open ? 'fixed inset-x-0 top-14 bottom-0 z-40 block' : 'hidden'} ${
        collapsed ? 'lg:hidden' : 'lg:block'
      } overflow-y-auto border-slate-200 bg-slate-50 p-4 lg:sticky lg:inset-auto lg:top-14 lg:z-auto lg:h-[calc(100vh-3.5rem)] lg:w-72 lg:shrink-0 lg:border-r dark:border-slate-800 dark:bg-slate-900`}
    >
      <button
        onClick={close}
        className="mb-3 flex min-h-11 items-center gap-2 text-sm font-medium text-slate-600 lg:hidden dark:text-slate-300"
      >
        <Icon name="kreuz" className="size-4" />
        {t.kursinhaltSchliessen}
      </button>

      <a href={courseHref(part.id)} className="group flex items-center gap-3 rounded-lg">
        <TeilSymbol teil={part.id} />
        <span className="leading-tight font-bold group-hover:underline">{part.titel[sprache]}</span>
      </a>
      <div className="mt-4 mb-5 space-y-1.5">
        <ProgressBar done={done} total={part.kapitel.length} label={t.kursFortschritt(done, part.kapitel.length)} />
        <p className="text-xs text-slate-600 dark:text-slate-400">{t.kursFortschritt(done, part.kapitel.length)}</p>
      </div>

      <ol className="space-y-0.5">
        {part.kapitel.map((k, i) => {
          const isCurrent = k.id === chapter.id
          const isDone = completed.includes(k.id)
          return (
            <li key={k.id}>
              <a
                ref={isCurrent ? current : undefined}
                href={'#/' + k.id}
                aria-current={isCurrent ? 'page' : undefined}
                className={`flex items-start gap-3 rounded-lg px-2 py-2 text-sm leading-5 transition pointer-coarse:py-3 ${
                  isCurrent
                    ? 'bg-brand-100 font-semibold text-brand-900 dark:bg-brand-950 dark:text-brand-100'
                    : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <ProgressMark state={isDone ? 'done' : 'open'} current={isCurrent} />
                <span>
                  <span className="mr-1.5 tabular-nums">
                    {part.nummer}.{i + 1}
                  </span>
                  {k.titel[sprache]}
                  {isDone && <span className="sr-only"> ({t.erledigt})</span>}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
