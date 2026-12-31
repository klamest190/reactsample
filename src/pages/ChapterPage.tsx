import { Suspense, useEffect, useRef, useState } from 'react'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { GliederungMelden, type Abschnittseintrag } from '../components/Outline'
import { Icon } from '../components/Icon'
import { focusableWhenScrolling } from '../components/scrollFocus'
import { Aufklapppfeil, KARTE, Platzhalter } from '../components/Ui'
import { KapitelChip } from '../components/ChapterLink'
import { useFortschritt } from '../context/ProgressContext'
import { useAktiverAbschnitt } from '../hooks/useActiveSection'
import { KapitelIdProvider } from '../context/ChapterContext'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { aufbauendAuf, isProjectPart, type KapitelMitTeil } from '../course/course'
import { ExercisesSection } from '../learning/Exercises'

/**
 * The frame of every chapter, always in the same order:
 *   head (number, title, duration) -> learning goals -> content -> exercises -> where it leads
 * The chapter itself only brings the content. Navigation and "complete chapter" are not part of
 * the page: they stand in CourseNav and LessonBar (App.tsx) and stay in view.
 */
export function KapitelSeite({
  kapitel,
  abschnittZiel,
  istErledigt,
}: {
  kapitel: KapitelMitTeil
  /** A section ("abschnitt-3") or an exercise ("uebung-…") of this chapter. */
  abschnittZiel?: string
  istErledigt: boolean
}) {
  const { sprache } = useSprache()
  const t = useTexte()
  const { quiz } = useFortschritt()
  // Die Abschnitte kennt erst das gerenderte Kapitel - siehe Outline.tsx.
  const inhaltRef = useRef<HTMLDivElement>(null)
  const [gliederung, setGliederung] = useState<Abschnittseintrag[]>([])
  const aktiverAbschnitt = useAktiverAbschnitt(gliederung)

  // Sprung zu einem Abschnitt (#/kapitel-id/abschnitt-3).
  // `gliederung` muss in den Abhängigkeiten stehen: beim Kaltstart trifft das
  // Ziel ein, bevor das nachgeladene Kapitel da ist - dann greift der Effekt erneut.
  // The same holds for an exercise as target: its card carries the id (Exercises.tsx).
  useEffect(() => {
    if (!abschnittZiel || gliederung.length === 0) return
    const el = document.getElementById(abschnittZiel)
    // Instant: the editors above grow while they run, and a smooth scroll would aim at the old place.
    el?.scrollIntoView({ block: 'start', behavior: 'instant' })
    el?.querySelector<HTMLElement>(':scope > h2')?.focus({ preventScroll: true })
  }, [abschnittZiel, gliederung])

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
  const mitGliederung = gliederung.length > 2
  // The outline moves into a column on the right from xl. The Claude lessons need the width for
  // their terminal (split view from xl), so for them the column only comes at 2xl. Whole class
  // strings for the scanner. Everything else shares one width: text, editors, hints and demos end
  // on the same edge (max-w-3xl). With room to spare (wide:) the column takes all of it: editors
  // put their output next to the code, the text keeps its reading width.
  const splitView = kapitel.teil.id.startsWith('claude')
  const raster = splitView
    ? '2xl:grid 2xl:grid-cols-[minmax(0,1fr)_14rem] 2xl:gap-12'
    : 'max-w-3xl xl:grid xl:max-w-[65rem] xl:grid-cols-[minmax(0,48rem)_14rem] xl:gap-12 wide:max-w-none wide:grid-cols-[minmax(0,1fr)_14rem]'
  const ohneRand = splitView ? '2xl:hidden' : 'xl:hidden'
  const mitRand = splitView ? 'hidden 2xl:block' : 'hidden xl:block'

  return (
    <KapitelIdProvider id={kapitel.id}>
      <div className={raster}>
        <article className="min-w-0 space-y-12">
          <div className="space-y-6">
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
              <div ref={inhaltRef} className="space-y-12">
                <Inhalt />
                <GliederungMelden wurzel={inhaltRef} melden={setGliederung} />
              </div>
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundary>
            {/* Übungen laden unabhängig vom Kapitel - ohne eigenen Platzhalter, sie stehen ja ganz unten. */}
            <Suspense fallback={<Platzhalter label={t.kapitelLaedt} bloecke={1} />}>
              <ExercisesSection chapterId={kapitel.id} target={abschnittZiel} />
            </Suspense>
          </ErrorBoundary>

          {(nachfolger.length > 0 || kapitel.teil.playground !== false || quizStand) && (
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
