import { alleKapitel, type KapitelMitTeil } from '../course/course'
import { useTexte } from '../i18n/LanguageContext'
import type { LessonSteps } from './CourseNav'
import { Icon } from './Icon'
import { ProgressMark } from './ProgressMark'
import { Button, ButtonLink } from './Ui'

/**
 * The bar at the bottom of a lesson: back, where you are, and the one next thing to do. It stays in
 * view, and its upper edge is the progress - one piece per step of the chapter.
 *
 * Step by step, "Next" leads through the chapter and the last step completes it. Chapters shown as
 * one page (projects, Claude lessons, the "one page" view) only have "Complete chapter".
 */
export function LessonBar({
  chapter,
  lesson,
  finishedSteps,
  finishStep,
  isDone,
  setDone,
  navigate,
}: {
  chapter: KapitelMitTeil
  lesson: LessonSteps | null
  finishedSteps: string[]
  finishStep: (step: string) => void
  isDone: boolean
  setDone: (value: boolean) => void
  navigate: (id: string) => void
}) {
  const t = useTexte()
  const index = alleKapitel.indexOf(chapter)
  const next = alleKapitel[index + 1]
  const siblings = chapter.teil.kapitel

  const steps = lesson?.steps ?? []
  const position = steps.findIndex((s) => s.id === lesson?.current)
  const nextStep = steps[position + 1]
  const back = position > 0 ? `${chapter.id}/${steps[position - 1].id}` : alleKapitel[index - 1]?.id

  return (
    <nav
      aria-label={t.kapitelBlaettern}
      className="sticky bottom-0 z-30 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      {lesson && (
        <div role="progressbar" aria-label={t.schrittVon(position + 1, steps.length)} aria-valuenow={position + 1} aria-valuemin={1} aria-valuemax={steps.length} className="-mt-px flex gap-0.5">
          {steps.map((step, i) => (
            <span
              key={step.id}
              className={`h-1 flex-1 ${
                i === position
                  ? 'bg-brand-600 dark:bg-brand-400'
                  : isDone || finishedSteps.includes(step.id)
                    ? 'bg-brand-300 dark:bg-brand-700'
                    : 'bg-slate-200 dark:bg-slate-800'
              }`}
            />
          ))}
        </div>
      )}
      <div className="flex min-h-16 items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
        {back && (
          <ButtonLink variante="sekundaer" href={'#/' + back}>
            <Icon name="pfeilLinks" className="size-4" />
            {t.schrittZurueck}
          </ButtonLink>
        )}
        <p className="min-w-0 truncate text-sm text-slate-600 tabular-nums max-sm:hidden dark:text-slate-400">
          {lesson ? t.schrittVon(position + 1, steps.length) : t.kapitelVon(siblings.findIndex((k) => k.id === chapter.id) + 1, siblings.length)}
        </p>

        <div className="ml-auto flex min-w-0 items-center gap-3">
          {nextStep ? (
            <>
              <span className="min-w-0 truncate text-sm text-slate-600 max-md:hidden dark:text-slate-400">{nextStep.titel}</span>
              <ButtonLink href={`#/${chapter.id}/${nextStep.id}`} onClick={() => finishStep(steps[position].id)} className="min-w-28 shrink-0">
                {t.schrittWeiter}
              </ButtonLink>
            </>
          ) : isDone ? (
            <>
              <span className="hidden items-center gap-2 text-sm font-medium sm:flex">
                <ProgressMark state="done" />
                {t.kapitelAbgeschlossen}
              </span>
              <button
                onClick={() => setDone(false)}
                className="min-h-9 rounded text-sm text-slate-600 underline underline-offset-2 pointer-coarse:min-h-11 dark:text-slate-400"
              >
                {t.rueckgaengig}
              </button>
              {next && <ButtonLink href={'#/' + next.id}>{t.weiter}</ButtonLink>}
            </>
          ) : (
            <Button
              onClick={() => {
                if (lesson) finishStep(lesson.current)
                setDone(true)
                navigate(next ? next.id : '')
              }}
            >
              <Icon name="haken" className="size-4" />
              {/* One text node per part: the page test looks for "Kapitel abschließen". */}
              <span>
                {t.kapitelAbschliessen}
                {next && <span className="hidden sm:inline">{t.undWeiter}</span>}
              </span>
            </Button>
          )}
        </div>
      </div>
    </nav>
  )
}
