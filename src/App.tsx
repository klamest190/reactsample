import { lazy, Suspense, useEffect, useEffectEvent, useState } from 'react'
import { CourseNav, type LessonSteps } from './components/CourseNav'
import { Header, type Area } from './components/Header'
import { Icon } from './components/Icon'
import { LessonBar } from './components/LessonBar'
import { PAGE, Platzhalter } from './components/Ui'
import { useFortschritt } from './context/ProgressContext'
import { useHashRoute } from './hooks/useHashRoute'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useSprache, useTexte } from './i18n/LanguageContext'
import { alleKapitel, courseHref, isProjectPart, kurs } from './course/course'
import { Startseite } from './pages/HomePage'

// Only the start page is part of the first download. A chapter page brings the editors along,
// the glossary and the search bring the glossary data - loaded when needed (the chapter page
// already while the browser is idle, see below).
const ladeKapitelSeite = () => import('./pages/ChapterPage')
const KapitelSeite = lazy(() => ladeKapitelSeite().then((modul) => ({ default: modul.KapitelSeite })))
const CoursePage = lazy(() => import('./pages/CoursePage').then((modul) => ({ default: modul.CoursePage })))
const ExercisesPage = lazy(() => import('./pages/ExercisesPage').then((modul) => ({ default: modul.ExercisesPage })))
const Playground = lazy(() => import('./pages/Playground').then((modul) => ({ default: modul.Playground })))
const Glossar = lazy(() => import('./pages/GlossaryPage').then((modul) => ({ default: modul.Glossar })))
const Suche = lazy(() => import('./components/Search').then((modul) => ({ default: modul.Suche })))

/**
 * App = layout + navigation + learning progress.
 *
 * Every page has the same header with the four areas (courses, exercises, playground, glossary).
 * A lesson adds the content of its course on the left and the lesson bar at the bottom; all other
 * pages use the full width.
 *
 * Concepts used here:
 *  - Lifting state up: the progress is unpacked here and passed on as a prop. It lives one level
 *    higher in the progress context, because the chapter page is rebuilt on every change of
 *    chapter and quiz results have to survive that.
 *  - Derived values: the current chapter and course are computed, not stored as state.
 *  - Mini routing through the URL hash (see hooks/useHashRoute.ts).
 *  - Language, theme and progress come through context (see i18n/ and context/).
 */
export default function App() {
  const { sprache } = useSprache()
  const t = useTexte()
  const [route, navigieren] = useHashRoute()
  const { erledigt, kapitelSetzen, schritte, schrittErledigt } = useFortschritt()
  // The course content next to a lesson: a column that can be collapsed (remembered), on small
  // screens an overlay. The overlay remembers its route - so it closes on any change of page.
  const [navOpen, setNavOpen] = useLocalStorage('lernpfad-kursinhalt-offen', true)
  // Chapters step by step (default) or as one long page. The open chapter reports its steps.
  const [stepView, setStepView] = useLocalStorage('lernpfad-schrittweise', true)
  const [reported, setReported] = useState<LessonSteps | null>(null)
  const [overlayAtRoute, setOverlayAtRoute] = useState<string | null>(null)
  const overlayOpen = overlayAtRoute === route
  // Die Suche merkt sich, auf welcher Seite sie geöffnet wurde. Wechselt die Seite
  // (z. B. per Zurück-Knopf), ist sie dadurch automatisch zu - ganz ohne Effekt.
  const [sucheBeiRoute, setSucheBeiRoute] = useState<string | null>(null)
  const sucheOffen = sucheBeiRoute === route
  const sucheOeffnen = () => setSucheBeiRoute(route)
  const beiStrgK = useEffectEvent(sucheOeffnen)

  // The route has at most two parts: page and target inside it, e.g. "hooks-usestate/abschnitt-3",
  // "glossar/closure" or "kurs/react". No chapter id contains a "/".
  const [seite, unterseite] = route.split('/')
  const kapitel = alleKapitel.find((k) => k.id === seite)
  const lesson = kapitel && reported?.chapter === kapitel.id ? reported : null
  const finishedSteps = (kapitel && schritte[kapitel.id]) ?? []
  const course = kurs.find((part) => part.id === (isProjectPart(seite) ? seite : seite === 'kurs' ? unterseite : undefined))
  const area: Area =
    seite === 'uebungen' ? 'exercises' : seite === 'playground' ? 'playground' : seite === 'glossar' ? 'glossary' : 'courses'

  const glossarZiel = seite === 'glossar' ? unterseite : undefined
  const abschnittZiel = kapitel ? unterseite : undefined

  // The next click probably opens a chapter: fetch its page while the browser has nothing to do.
  useEffect(() => {
    const bereit = () => void ladeKapitelSeite()
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(bereit, { timeout: 3000 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(bereit, 1500)
    return () => clearTimeout(id)
  }, [])

  // Bei jedem Seitenwechsel nach oben scrollen - außer wenn ein Ziel
  // innerhalb der Seite angesprungen wird, das scrollt selbst.
  useEffect(() => {
    if (!glossarZiel && !abschnittZiel) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route, glossarZiel, abschnittZiel])

  // Tab-Titel passend zu Seite und Sprache.
  useEffect(() => {
    const titel = kapitel
      ? `${kapitel.nummer} ${kapitel.titel[sprache]}`
      : course
        ? course.titel[sprache]
        : { exercises: t.uebungenTitel, playground: t.playground, glossary: t.glossar, courses: '' }[area]
    document.title = titel ? `${titel} · ${t.appTitel}` : t.appTitel
  }, [kapitel, course, area, sprache, t])

  // Strg/⌘ + K öffnet die Suche von überall.
  useEffect(() => {
    function tasten(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        beiStrgK()
      }
    }
    window.addEventListener('keydown', tasten)
    return () => window.removeEventListener('keydown', tasten)
  }, [])

  const navButton = 'min-h-9 items-center gap-2 rounded-lg pr-2 font-medium text-slate-700 transition hover:text-slate-950 pointer-coarse:min-h-11 dark:text-slate-300 dark:hover:text-white'

  return (
    <div className="flex min-h-screen flex-col">
      {/* Skips header and course content. A button, not a link: the hash router would read
          <a href="#inhalt"> as a change of page. */}
      <button
        onClick={() => document.getElementById('inhalt')?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.zumInhalt}
      </button>

      <Header area={area} completed={erledigt.length} openSearch={sucheOeffnen} />

      {/* data-nav: read by the wide: variant (index.css). */}
      <div data-nav={kapitel && navOpen ? 'open' : 'collapsed'} className="flex flex-1">
        {kapitel && (
          <CourseNav
            chapter={kapitel}
            lesson={lesson}
            finishedSteps={finishedSteps}
            completed={erledigt}
            open={overlayOpen}
            close={() => setOverlayAtRoute(null)}
            collapsed={!navOpen}
          />
        )}

        <main
          id="inhalt"
          tabIndex={-1}
          className={`flex min-w-0 flex-1 flex-col outline-none ${kapitel ? 'bg-white dark:bg-slate-950' : ''}`}
        >
          {kapitel ? (
            <>
              <div className="flex min-h-12 items-center gap-x-4 border-b border-slate-200 px-4 text-sm sm:px-6 lg:px-8 dark:border-slate-800">
                <button onClick={() => setOverlayAtRoute(route)} aria-expanded={overlayOpen} aria-controls="kursinhalt" className={`flex lg:hidden ${navButton}`}>
                  <Icon name="liste" className="size-4" />
                  {t.kursinhalt}
                </button>
                <button
                  onClick={() => setNavOpen(!navOpen)}
                  aria-expanded={navOpen}
                  aria-controls="kursinhalt"
                  title={navOpen ? t.navEinklappen : t.navAusklappen}
                  className={`hidden lg:flex ${navButton}`}
                >
                  <Icon name="liste" className="size-4" />
                  {t.kursinhalt}
                </button>
                <a
                  href={courseHref(kapitel.teil.id)}
                  className="shrink-0 text-slate-600 hover:text-brand-700 hover:underline max-md:hidden dark:text-slate-400 dark:hover:text-brand-300"
                >
                  {kapitel.teil.kurztitel[sprache]}
                </a>
                <span className="min-w-0 truncate font-medium">
                  {kapitel.nummer} {kapitel.titel[sprache]}
                </span>
                {(lesson || !stepView) && !isProjectPart(kapitel.teil.id) && !kapitel.teil.id.startsWith('claude') && (
                  <button
                    onClick={() => setStepView(!stepView)}
                    className="ml-auto min-h-9 shrink-0 rounded text-slate-600 underline-offset-2 hover:text-brand-700 hover:underline max-sm:hidden pointer-coarse:min-h-11 dark:text-slate-400 dark:hover:text-brand-300"
                  >
                    {stepView ? t.ansichtSeite : t.ansichtSchritte}
                  </button>
                )}
              </div>
              <div className="flex-1 px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10">
                <Suspense fallback={<Platzhalter label={kapitel.titel[sprache]} />}>
                  <KapitelSeite
                    // key: frischer State (Quiz, Demos) bei jedem Kapitel- und Sprachwechsel.
                    // Der Abschnitt gehört bewusst NICHT in den key - sonst würde ein
                    // Sprung innerhalb des Kapitels es neu aufbauen und das Quiz leeren.
                    key={kapitel.id + sprache}
                    kapitel={kapitel}
                    abschnittZiel={abschnittZiel}
                    istErledigt={erledigt.includes(kapitel.id)}
                    stepView={stepView}
                    reportSteps={setReported}
                  />
                </Suspense>
              </div>
              <LessonBar
                chapter={kapitel}
                lesson={lesson}
                finishedSteps={finishedSteps}
                finishStep={(step) => schrittErledigt(kapitel.id, step)}
                isDone={erledigt.includes(kapitel.id)}
                setDone={(value) => kapitelSetzen(kapitel.id, value)}
                navigate={navigieren}
              />
            </>
          ) : (
            <Suspense
              fallback={
                <div className={`${PAGE} py-10`}>
                  <Platzhalter label={t.laeuft} />
                </div>
              }
            >
              {course ? (
                <CoursePage key={course.id} part={course} completed={erledigt} />
              ) : area === 'exercises' ? (
                <ExercisesPage />
              ) : area === 'glossary' ? (
                <Glossar ziel={glossarZiel} />
              ) : area === 'playground' ? (
                <Playground teil={unterseite} />
              ) : (
                <Startseite erledigt={erledigt} />
              )}
            </Suspense>
          )}
        </main>
      </div>

      {sucheOffen && (
        <Suspense fallback={null}>
          <Suche offen schliessen={() => setSucheBeiRoute(null)} navigieren={navigieren} />
        </Suspense>
      )}
    </div>
  )
}
