import { useEffect, useRef } from 'react'
import { alleKapitel, courseHref, type KapitelMitTeil } from '../course/course'
import { unitsOf } from '../course/units'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { CourseArt } from './CourseArt'
import { Icon } from './Icon'
import type { Abschnittseintrag } from './Outline'
import { ProgressBar, ProgressMark } from './ProgressMark'

/** The steps of the open chapter - known only once the chapter has rendered (ChapterPage reports them). */
export type LessonSteps = { chapter: string; steps: Abschnittseintrag[]; current: string }

/**
 * The content of one course next to its lessons: course, progress, units, chapters - and below the
 * open chapter its steps. Only this course, the others are one click away in the catalogue. From lg
 * up a column on the left that can be collapsed, below that an overlay opened from the lesson header.
 */
export function CourseNav({
  chapter,
  lesson,
  finishedSteps,
  completed,
  open,
  close,
  collapsed,
}: {
  chapter: KapitelMitTeil
  lesson: LessonSteps | null
  finishedSteps: string[]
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
    if (link && list) list.scrollTop = Math.max(0, link.offsetTop - list.clientHeight / 3)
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
        <CourseArt course={part.id} className="w-16" />
        <span className="leading-tight font-bold group-hover:underline">{part.titel[sprache]}</span>
      </a>
      <div className="mt-4 mb-6 space-y-1.5">
        <ProgressBar done={done} total={part.kapitel.length} label={t.kursFortschritt(done, part.kapitel.length)} />
        <p className="text-xs text-slate-600 dark:text-slate-400">{t.kursFortschritt(done, part.kapitel.length)}</p>
      </div>

      <div className="space-y-5">
        {unitsOf(part).map((unit) => (
          <div key={unit.id}>
            {unit.title && <p className="mb-1.5 px-2 text-sm font-bold">{unit.title[sprache]}</p>}
            <ol className="space-y-0.5">
              {unit.chapterIds.map((id) => {
                const k = alleKapitel.find((c) => c.id === id)!
                const isCurrent = id === chapter.id
                const isDone = completed.includes(id)
                return (
                  <li key={id}>
                    <a
                      ref={isCurrent ? current : undefined}
                      href={'#/' + id}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`flex items-start gap-3 rounded-lg px-2 py-2 text-sm leading-5 transition pointer-coarse:py-3 ${
                        isCurrent
                          ? 'font-semibold text-slate-950 dark:text-white'
                          : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                      } ${isCurrent && !lesson ? 'bg-brand-100 dark:bg-brand-950' : ''}`}
                    >
                      <ProgressMark state={isDone ? 'done' : 'open'} current={isCurrent} />
                      <span>
                        <span className="mr-1.5 tabular-nums">{k.nummer}</span>
                        {k.titel[sprache]}
                        {isDone && <span className="sr-only"> ({t.erledigt})</span>}
                      </span>
                    </a>
                    {isCurrent && lesson && <Steps lesson={lesson} finished={isDone ? lesson.steps.map((s) => s.id) : finishedSteps} />}
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
    </nav>
  )
}

/** The steps of the open chapter. A check in front of the finished ones, the current one tinted. */
function Steps({ lesson, finished }: { lesson: LessonSteps; finished: string[] }) {
  const t = useTexte()
  return (
    <ol className="mt-0.5 mb-2 space-y-px">
      {lesson.steps.map((step) => {
        const isCurrent = step.id === lesson.current
        const isFinished = finished.includes(step.id)
        return (
          <li key={step.id}>
            <a
              href={`#/${lesson.chapter}/${step.id}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`flex items-start gap-3 rounded-lg px-2 py-1.5 text-sm leading-5 transition pointer-coarse:py-3 ${
                isCurrent
                  ? 'bg-brand-100 font-semibold text-brand-900 dark:bg-brand-950 dark:text-brand-100'
                  : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <span aria-hidden className="flex size-5 shrink-0 items-center justify-center text-brand-700 dark:text-brand-300">
                {isFinished && <Icon name="haken" className="size-3.5" />}
              </span>
              <span>
                {step.titel}
                {isFinished && <span className="sr-only"> ({t.erledigt})</span>}
              </span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}
