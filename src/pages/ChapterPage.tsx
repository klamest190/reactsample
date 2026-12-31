import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { LessonSteps } from '../components/CourseNav'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { GliederungMelden, STEP_CHECK, STEP_EXERCISES, type Abschnittseintrag } from '../components/Outline'
import { Icon } from '../components/Icon'
import { focusableWhenScrolling } from '../components/scrollFocus'
import { Aufklapppfeil, KARTE, Platzhalter } from '../components/Ui'
import { KapitelChip } from '../components/ChapterLink'
import { useFortschritt } from '../context/ProgressContext'
import { useAktiverAbschnitt } from '../hooks/useActiveSection'
import { KapitelIdProvider } from '../context/ChapterContext'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { aufbauendAuf, isProjectPart, type KapitelMitTeil } from '../course/course'
import { uebungenFuer } from '../course/exercises'
import { ExercisesSection } from '../learning/Exercises'

/**
 * The frame of every chapter, always in the same order:
 *   head (number, title, duration) -> learning goals -> content -> exercises -> where it leads
 *
 * Step by step (the default) only one section stands on the page at a time, followed by the quiz
 * with the summary and the exercises as steps of their own. Everything stays mounted and only the
 * other steps are hidden: a half-written exercise or a running preview survives going back. The
 * step is part of the address (#/js-arrays/abschnitt-3), so the back button works as expected.
 * Project steps and Claude lessons have their own layout and always stand on one page.
 *
 * The chapter itself only brings the content. Navigation and "complete chapter" are not part of
 * the page: they stand in CourseNav and LessonBar (App.tsx) and stay in view.
 */
export function KapitelSeite({
  kapitel,
  abschnittZiel,
  istErledigt,
  stepView,
  reportSteps,
}: {
  kapitel: KapitelMitTeil
  /** A section ("abschnitt-3") or an exercise ("uebung-…") of this chapter. */
  abschnittZiel?: string
  istErledigt: boolean
  /** The learner's choice: one step at a time (true) or the whole chapter on one page. */
  stepView: boolean
  /** Tells the frame (course content, lesson bar) which steps there are. null: one page. */
  reportSteps: (lesson: LessonSteps | null) => void
}) {
  const { sprache } = useSprache()
  const t = useTexte()
  const { quiz, zuletztSetzen } = useFortschritt()
  // Die Abschnitte kennt erst das gerenderte Kapitel - siehe Outline.tsx.
  const inhaltRef = useRef<HTMLDivElement>(null)
  const [gliederung, setGliederung] = useState<Abschnittseintrag[]>([])
  const aktiverAbschnitt = useAktiverAbschnitt(gliederung)

  const splitView = kapitel.teil.id.startsWith('claude')
  // The exercises load on their own - they are a step only if this chapter has any. null: not known yet.
  const [hasExercises, setHasExercises] = useState<boolean | null>(null)
  useEffect(() => {
    let active = true
    void uebungenFuer(kapitel.id).then((list) => active && setHasExercises(list.length > 0))
    return () => {
      active = false
    }
  }, [kapitel.id])

  const stepped = stepView && !splitView && !isProjectPart(kapitel.teil.id) && gliederung.length > 2
  const wanted = abschnittZiel?.startsWith('uebung-') ? STEP_EXERCISES : abschnittZiel
  const known = (wanted === STEP_EXERCISES && hasExercises !== false) || gliederung.some((s) => s.id === wanted)
  const current = stepped ? (known ? wanted! : gliederung[0].id) : undefined
  const isFirst = !current || current === gliederung[0].id

  // Hide the other steps. The blocks belong to the chapter component, so this happens on the DOM
  // (Outline.tsx has marked them) - before the browser paints.
  useLayoutEffect(() => {
    for (const block of inhaltRef.current?.children ?? []) {
      if (block instanceof HTMLElement) block.hidden = current !== undefined && block.dataset.step !== current
    }
  }, [gliederung, current])

  useEffect(() => {
    if (!current) {
      reportSteps(null)
      zuletztSetzen({ chapter: kapitel.id })
      return
    }
    // Opened directly at the exercises: wait until they are known, or the bar would say "step 0".
    if (current === STEP_EXERCISES && !hasExercises) return
    const steps = hasExercises ? [...gliederung, { id: STEP_EXERCISES, titel: t.schrittUebungen }] : gliederung
    reportSteps({ chapter: kapitel.id, steps, current })
    zuletztSetzen({ chapter: kapitel.id, step: { id: current, position: steps.findIndex((s) => s.id === current) + 1, total: steps.length } })
  }, [kapitel.id, gliederung, current, hasExercises, t, reportSteps, zuletztSetzen])

  // Sprung zu einem Abschnitt (#/kapitel-id/abschnitt-3).
  // `gliederung` muss in den Abhängigkeiten stehen: beim Kaltstart trifft das
  // Ziel ein, bevor das nachgeladene Kapitel da ist - dann greift der Effekt erneut.
  // The same holds for an exercise as target: its card carries the id (Exercises.tsx).
  useEffect(() => {
    if (!abschnittZiel || gliederung.length === 0) return
    // A step starts at the top of the page. Exercises scroll to their own card.
    if (stepped && !abschnittZiel.startsWith('uebung-')) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      // Quiz and exercises carry their title outside of the chapter's own blocks.
      const title = document.querySelector<HTMLElement>(`#${CSS.escape(abschnittZiel)} > h2, [data-step-title="${CSS.escape(abschnittZiel)}"]`)
      title?.focus({ preventScroll: true })
      return
    }
    const el = document.getElementById(abschnittZiel)
    // Instant: the editors above grow while they run, and a smooth scroll would aim at the old place.
    el?.scrollIntoView({ block: 'start', behavior: 'instant' })
    el?.querySelector<HTMLElement>(':scope > h2')?.focus({ preventScroll: true })
  }, [abschnittZiel, gliederung, stepped])

  // Der gespeicherte Quizstand - hier ohne Fragenzahl zur Hand, deshalb
  // reicht die eingebaute Prüfung aus dem Stand selbst.
  const quizStand = quiz[kapitel.id]
  // Jedes Kapitel gibt es als eigene Komponente pro Sprache.
  const Inhalt = kapitel.Komponente[sprache]
  // Roter Faden rückwärts: wer baut auf diesem Kapitel auf? Projektschritte getrennt anzeigen.
  const nachfolger = aufbauendAuf(kapitel.id)
  const imProjekt = nachfolger.filter((k) => isProjectPart(k.teil.id))
  const weiterfuehrend = nachfolger.filter((k) => !isProjectPart(k.teil.id))

  // Erst ab drei Abschnitten lohnt ein Verzeichnis - darunter sieht man ohnehin alles.
  const mitGliederung = !stepped && gliederung.length > 2
  // The outline moves into a column on the right from xl. The Claude lessons need the width for
  // their terminal (split view from xl), so for them the column only comes at 2xl. Whole class
  // strings for the scanner. Everything else shares one width: text, editors, hints and demos end
  // on the same edge (max-w-3xl). With room to spare (wide:) the column takes all of it: editors
  // put their output next to the code, the text keeps its reading width.
  const raster = stepped
    ? 'mx-auto max-w-3xl wide:max-w-6xl'
    : splitView
      ? '2xl:grid 2xl:grid-cols-[minmax(0,1fr)_14rem] 2xl:gap-12'
      : 'max-w-3xl xl:grid xl:max-w-[65rem] xl:grid-cols-[minmax(0,48rem)_14rem] xl:gap-12 wide:max-w-none wide:grid-cols-[minmax(0,1fr)_14rem]'
  const ohneRand = splitView ? '2xl:hidden' : 'xl:hidden'
  const mitRand = splitView ? 'hidden 2xl:block' : 'hidden xl:block'

  return (
    <KapitelIdProvider id={kapitel.id}>
      <div className={raster}>
        <article className="min-w-0 space-y-12">
          {/* The head of the chapter belongs to its first step. Later steps keep the title for screen
              readers - visibly it stands in the row above (App.tsx). */}
          {!isFirst && (
            <h1 className="sr-only">
              {kapitel.nummer} {kapitel.titel[sprache]}
            </h1>
          )}
          <div className="space-y-6" hidden={!isFirst}>
            <header className="space-y-4">
              <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                <span className="mr-3 text-slate-500 tabular-nums dark:text-slate-400">{kapitel.nummer}</span>
                {kapitel.titel[sprache]}
              </h1>
              <p className="max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-400">{kapitel.kurz[sprache]}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Icon name="uhr" className="size-4" />
                  {t.dauer(kapitel.dauer)}
                </span>
                {kapitel.grundlagen.length > 0 && (
                  <span className="flex flex-wrap items-center gap-1.5">
                    {t.bautAuf}
                    {kapitel.grundlagen.map((id) => (
                      <KapitelChip key={id} id={id} />
                    ))}
                  </span>
                )}
              </div>
            </header>

            <section aria-labelledby="lernziele-titel" className="rounded-xl bg-slate-100 p-5 dark:bg-slate-900">
              <h2 id="lernziele-titel" className="font-semibold">
                {t.lernzieleTitel}
              </h2>
              {/* Dots until the chapter is done, then checks: a check in front of an unread goal
                  would claim the opposite. */}
              <ul className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                {kapitel.lernziele[sprache].map((ziel) => (
                  <li key={ziel} className="flex gap-2.5">
                    <span aria-hidden className="mt-0.5 flex size-4 shrink-0 items-center justify-center text-brand-700 dark:text-brand-300">
                      {istErledigt ? <Icon name="haken" className="size-4" /> : <span className="size-1.5 rounded-full bg-current" />}
                    </span>
                    {ziel}
                  </li>
                ))}
              </ul>
            </section>

            {mitGliederung && (
              <details className={`${KARTE} group text-sm ${ohneRand}`}>
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-5 py-2 font-semibold">
                  {t.aufDieserSeite}
                  <span className="transition group-open:rotate-90">
                    <Aufklapppfeil offen={false} />
                  </span>
                </summary>
                <nav aria-label={t.aufDieserSeite}>
                  <ol className="px-5 pb-3">
                    {gliederung.map((abschnitt) => (
                      <li key={abschnitt.id}>
                        {/* Eine Route, kein nacktes #fragment - sonst denkt der Hash-Router, die Seite wechselt. */}
                        <a
                          href={`#/${kapitel.id}/${abschnitt.id}`}
                          className="block py-1.5 text-slate-700 hover:text-brand-700 hover:underline pointer-coarse:py-3 dark:text-slate-300 dark:hover:text-brand-300"
                        >
                          {abschnitt.titel}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>
            )}
          </div>

          <ErrorBoundary>
            {/* Kapitel werden per lazy() nachgeladen - solange zeigt Suspense den Platzhalter. */}
            <Suspense fallback={<Platzhalter label={t.kapitelLaedt} />}>
              {/* The quiz brings only an h3 - as a page of its own it needs a title. */}
              {current === STEP_CHECK && (
                <h2 tabIndex={-1} data-step-title={STEP_CHECK} className="mb-6 text-3xl font-bold tracking-tight outline-none">
                  {t.schrittQuiz}
                </h2>
              )}
              {/* From the second step on, the section title is the title of the page. */}
              <div ref={inhaltRef} hidden={current === STEP_EXERCISES} className={`space-y-12 ${isFirst ? '' : '[&>section>h2]:text-3xl'}`}>
                <Inhalt />
                <GliederungMelden checkTitle={t.schrittQuiz} melden={setGliederung} />
              </div>
            </Suspense>
          </ErrorBoundary>

          <div hidden={current !== undefined && current !== STEP_EXERCISES} className={current ? '[&_h2]:text-3xl' : ''}>
            <ErrorBoundary>
              {/* Übungen laden unabhängig vom Kapitel - ohne eigenen Platzhalter, sie stehen ja ganz unten. */}
              <Suspense fallback={<Platzhalter label={t.kapitelLaedt} bloecke={1} />}>
                <ExercisesSection chapterId={kapitel.id} target={abschnittZiel} />
              </Suspense>
            </ErrorBoundary>
          </div>

          {(!current || current === (hasExercises ? STEP_EXERCISES : gliederung.at(-1)?.id)) && (nachfolger.length > 0 || kapitel.teil.playground !== false || quizStand) && (
            <footer className="space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {quizStand && (
                <p className="flex items-center gap-2">
                  <Icon name="frage" className="size-4" />
                  {t.quizTitel}: {t.quizStand(quizStand.correct, quizStand.total)}
                </p>
              )}
              {imProjekt.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {t.imProjekt}
                  {imProjekt.map((k) => (
                    <KapitelChip key={k.id} id={k.id} />
                  ))}
                </div>
              )}
              {weiterfuehrend.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {t.daraufAufbauen}
                  {weiterfuehrend.map((k) => (
                    <KapitelChip key={k.id} id={k.id} />
                  ))}
                </div>
              )}
              {kapitel.teil.playground !== false && (
                <p>
                  {t.playgroundHinweis(kapitel.teil.kurztitel[sprache])}{' '}
                  <a
                    href={'#/playground/' + kapitel.teil.id}
                    className="font-medium text-brand-700 underline underline-offset-2 dark:text-brand-300"
                  >
                    {t.zumPlayground}
                  </a>
                </p>
              )}
            </footer>
          )}
        </article>

        {mitGliederung && (
          <aside className={mitRand}>
            <nav
              ref={focusableWhenScrolling}
              aria-labelledby="gliederung-rand-titel"
              className="sticky top-24 max-h-[calc(100vh-12rem)] overflow-y-auto text-sm"
            >
              <h2 id="gliederung-rand-titel" className="mb-3 font-semibold">
                {t.aufDieserSeite}
              </h2>
              <ol className="space-y-0.5">
                {gliederung.map((abschnitt) => {
                  const aktiv = abschnitt.id === aktiverAbschnitt
                  return (
                    <li key={abschnitt.id}>
                      <a
                        href={`#/${kapitel.id}/${abschnitt.id}`}
                        aria-current={aktiv ? 'location' : undefined}
                        className={`block py-1 leading-snug transition ${
                          aktiv
                            ? 'font-semibold text-brand-700 dark:text-brand-300'
                            : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {abschnitt.titel}
                      </a>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </aside>
        )}
      </div>
    </KapitelIdProvider>
  )
}
