import { use, useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { LevelBadge } from '../components/LevelBadge'
import { ProgressMark } from '../components/ProgressMark'
import { Aufklapppfeil, KARTE } from '../components/Ui'
import { useFortschritt } from '../context/ProgressContext'
import { Verweis } from '../components/ChapterLink'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { uebungenFuer } from '../course/exercises'
import type { CodeUebung, Uebung, Vorhersage } from '../course/exercises/types'
import { CodeBlock } from './CodeBlock'
import { Text } from './Text'
import { TryIt, type TryItProps } from './TryIt'

/**
 * Zusätzliche Übungen am Ende eines Kapitels. Alle sind frei zugänglich, aber
 * eingeklappt - so bleibt die Seite übersichtlich und die Editoren starten erst,
 * wenn man eine Übung wirklich öffnet.
 */

export function ExercisesSection({ chapterId, target }: { chapterId: string; target?: string }) {
  const list = use(uebungenFuer(chapterId))
  const t = useTexte()
  const { uebungen: exercises } = useFortschritt()
  if (list.length === 0) return null

  const solved = list.filter((u) => exercises.includes('uebung-' + u.id)).length

  return (
    <section className="space-y-3" aria-labelledby="uebungen-titel">
      <div>
        {/* Target of the focus when the exercises are a step of their own (ChapterPage.tsx). */}
        <h2 id="uebungen-titel" tabIndex={-1} data-step-title="uebungen" className="flex outline-none flex-wrap items-baseline justify-between gap-2 text-2xl font-bold tracking-tight">
          {t.uebungenTitel}
          <span className="text-sm font-normal text-slate-500 tabular-nums dark:text-slate-400">
            {t.uebungenGeloest(solved, list.length)}
          </span>
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.uebungenText}</p>
      </div>
      <div className="space-y-2">
        {list.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} isTarget={target === 'uebung-' + exercise.id} />
        ))}
      </div>
    </section>
  )
}

function ExerciseCard({ exercise, isTarget }: { exercise: Uebung; isTarget: boolean }) {
  const { sprache: language } = useSprache()
  const t = useTexte()
  const { uebungen: exercises } = useFortschritt()
  // Opened by a link from the exercise list (#/js-arrays/uebung-…), until someone toggles it.
  const [choice, setChoice] = useState<boolean | null>(null)
  const open = choice ?? isTarget
  const card = useRef<HTMLDivElement>(null)
  // The chapter above may still be loading - ChapterPage scrolls here again once it stands.
  useEffect(() => {
    if (!isTarget) return
    card.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    card.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [isTarget])
  const isSolved = exercises.includes('uebung-' + exercise.id)

  return (
    <div ref={card} id={'uebung-' + exercise.id} className={`${KARTE} scroll-mt-20 overflow-clip`} data-exercise={exercise.id}>
      <button
        onClick={() => setChoice(!open)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
      >
        <ProgressMark state={isSolved ? 'done' : 'open'} />
        <span className="min-w-0 flex-1 font-medium">
          {exercise.titel[language]}
          {isSolved && <span className="sr-only"> ({t.uebungGeloestKurz})</span>}
        </span>
        {exercise.wiederholung && (
          <span className="hidden shrink-0 text-xs text-slate-500 sm:inline dark:text-slate-400">
            {t.wiederholung}
          </span>
        )}
        <span className="max-sm:hidden">
          <LevelBadge level={exercise.stufe} />
        </span>
        <Aufklapppfeil offen={open} />
      </button>

      {open && (
        <div className="space-y-3 border-t border-slate-200 p-4 dark:border-slate-800">
          {exercise.wiederholung && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.wiederholungAus} <Verweis id={exercise.wiederholung} />
            </p>
          )}
          {exercise.stufe === 'vorhersage' ? (
            <PredictionTask exercise={exercise} />
          ) : (
            <ExerciseEditor exercise={exercise} />
          )}
        </div>
      )}
    </div>
  )
}

/**
 * Der Editor einer Übung. Jede Übung bringt genau die Felder mit, die ihr Modus braucht
 * (`properties` bei Spring, `project` bei Dockerfiles, `typTests` bei TypeScript …) -
 * deshalb reicht ein Aufruf für alle Modi. Der Titel steht schon auf der Karte.
 */
function ExerciseEditor({ exercise }: { exercise: CodeUebung }) {
  const { sprache: language } = useSprache()
  const props = {
    ...exercise,
    title: undefined,
    id: 'uebung-' + exercise.id,
    task: <Text text={exercise.task[language]} />,
  } as TryItProps
  return <TryIt {...props} />
}

function PredictionTask({ exercise }: { exercise: Vorhersage }) {
  const { sprache: language } = useSprache()
  const t = useTexte()
  const { uebungGeloest: markSolved } = useFortschritt()
  const [selected, setSelected] = useState<number | null>(null)
  const isCode = Array.isArray(exercise.antworten)
  const answers = Array.isArray(exercise.antworten) ? exercise.antworten : exercise.antworten[language]
  const revealed = selected !== null

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">
        <Text text={exercise.frage[language]} />
      </p>
      <CodeBlock code={exercise.code} language={exercise.hervorhebung} />
      <div className="grid gap-2 sm:grid-cols-2">
        {answers.map((answer, i) => {
          const style = !revealed
            ? 'border-slate-300 hover:border-brand-500 hover:bg-brand-50 dark:border-slate-700 dark:hover:bg-slate-800'
            : i === exercise.richtig
              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950'
              : i === selected
                ? 'border-rose-500 bg-rose-50 dark:bg-rose-950'
                : 'border-slate-200 opacity-60 dark:border-slate-800'
          return (
            <button
              key={i}
              disabled={revealed}
              onClick={() => {
                setSelected(i)
                // There are no tests here - the right prediction is what solves the exercise.
                if (i === exercise.richtig) markSolved('uebung-' + exercise.id)
              }}
              // Sprachneutrale Antworten sind Code-Ausgaben (monospace), übersetzte sind Fließtext.
              className={`min-w-0 rounded-lg border px-3 py-2 text-left text-sm wrap-anywhere transition ${isCode ? 'font-mono' : ''} ${style}`}
            >
              {revealed && i === exercise.richtig && <Icon name="haken" className="mr-1.5 inline size-3.5 text-emerald-700 dark:text-emerald-400" />}
              {revealed && i === selected && i !== exercise.richtig && <Icon name="kreuz" className="mr-1.5 inline size-3.5 text-rose-700 dark:text-rose-400" />}
              {answer}
            </button>
          )
        })}
      </div>
      {revealed && (
        <div className="space-y-2">
          <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {selected === exercise.richtig ? t.quizRichtig : t.quizFalsch}
            <Text text={exercise.erklaerung[language]} />
          </p>
          <button onClick={() => setSelected(null)} className="text-sm font-medium text-brand-600 hover:underline dark:text-brand-400">
            {t.quizNochmal}
          </button>
        </div>
      )}
    </div>
  )
}
