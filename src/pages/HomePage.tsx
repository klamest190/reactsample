import { lazy, Suspense, useState } from 'react'
import { CourseArt } from '../components/CourseArt'
import { ProgressBar } from '../components/ProgressMark'
import { Button, ButtonLink, PAGE, Taste } from '../components/Ui'
import { useFortschritt, type LastPlace } from '../context/ProgressContext'
import { alleKapitel, BEREICHE, courseHref, hoursOf, isProjectPart, kurs, type KapitelMitTeil, type Teil } from '../course/course'
import { useSprache, useTexte } from '../i18n/LanguageContext'

// The editor brings its runtime along - loaded after the page stands.
const TryIt = lazy(() => import('../learning/TryIt').then((m) => ({ default: m.TryIt })))

const FIRST_CODE = `const name = 'Ada'
const goals = ['JavaScript', 'AI']

for (const goal of goals) {
  console.log(\`\${name} learns \${goal}\`)
}`

/**
 * Start page. New here: what this is, and a real editor to write the first line in. Later: the
 * step you stopped at. Below it the catalogue, one path per area with its courses in order.
 */
export function Startseite({ erledigt }: { erledigt: string[] }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const { zuletzt } = useFortschritt()
  // The chapter that was open last, if it is not finished - otherwise the first open one.
  const last = zuletzt && !erledigt.includes(zuletzt.chapter) ? alleKapitel.find((k) => k.id === zuletzt.chapter) : undefined
  const next = last ?? alleKapitel.find((k) => !erledigt.includes(k.id))
  const started = erledigt.length > 0 || last !== undefined

  return (
    <>
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className={`${PAGE} py-10 lg:py-14`}>
          {started && next ? <Continue next={next} step={last && zuletzt?.step} completed={erledigt} /> : <Welcome key={sprache} allDone={!next} />}
        </div>
      </section>

      <div id="kurse" className={`${PAGE} scroll-mt-14 divide-y divide-slate-200 dark:divide-slate-800`}>
        {BEREICHE.map((area) => {
          const courses = kurs.filter((part) => part.bereich === area)
          const chapters = courses.flatMap((part) => part.kapitel)
          const done = chapters.filter((k) => erledigt.includes(k.id)).length
          return (
            <section key={area} aria-labelledby={`bereich-${area}`} className="grid gap-x-12 gap-y-4 py-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:py-16">
              <div className="space-y-3 self-start lg:sticky lg:top-24">
                <h2 id={`bereich-${area}`} className="text-2xl font-bold tracking-tight">
                  {t.bereiche[area].titel}
                </h2>
                <p className="max-w-prose leading-relaxed text-slate-600 dark:text-slate-400">{t.bereiche[area].text}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{t.kursGroesse(courses.length, hoursOf(chapters))}</p>
                {done > 0 && (
                  <div className="max-w-xs space-y-1.5 pt-1 text-sm text-slate-600 dark:text-slate-400">
                    <ProgressBar done={done} total={chapters.length} label={t.kursFortschritt(done, chapters.length)} />
                    <p>{t.kursFortschritt(done, chapters.length)}</p>
                  </div>
                )}
              </div>
              {/* The rows bring their own padding - the first picture lines up with the heading. */}
              <ol className="lg:-mt-3">
                {courses.map((part) => (
                  <li key={part.id}>
                    <CourseRow part={part} completed={erledigt} language={sprache} />
                  </li>
                ))}
              </ol>
            </section>
          )
        })}

        <div className="grid gap-10 py-10 text-sm leading-relaxed text-slate-600 lg:grid-cols-2 dark:text-slate-400">
          <EditorTips />
          <ResetProgress />
        </div>
      </div>
    </>
  )
}

// The caller gives it the language as key: a new start for the editor, like in the chapters.
function Welcome({ allDone }: { allDone: boolean }) {
  const t = useTexte()
  return (
    <div className="grid items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">{allDone ? t.allesGeschafft : t.heroTitel}</h1>
        <p className="max-w-xl text-xl leading-relaxed text-slate-600 dark:text-slate-400">{t.heroText}</p>
        <div className="flex flex-wrap items-center gap-3">
          {!allDone && (
            <ButtonLink href={'#/' + alleKapitel[0].id} groesse="gross">
              {t.jetztStarten}
            </ButtonLink>
          )}
          <Button variante="sekundaer" groesse="gross" onClick={() => document.getElementById('kurse')?.scrollIntoView()}>
            {t.kurseAnsehen}
          </Button>
        </div>
      </div>
      {!allDone && (
        <div className="min-h-88 min-w-0">
          <Suspense fallback={<div className="h-88 rounded-xl bg-slate-100 dark:bg-slate-900" />}>
            <TryIt id="start-erster-code" heading={t.probierSelbst} code={FIRST_CODE} task={t.heroEditorAufgabe} />
          </Suspense>
        </div>
      )}
    </div>
  )
}

function Continue({ next, step, completed }: { next: KapitelMitTeil; step?: LastPlace['step']; completed: string[] }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const part = next.teil
  const done = part.kapitel.filter((k) => completed.includes(k.id)).length
  return (
    <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
      <div className="space-y-6">
        <h1 className="max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {t.weiterMit} {next.titel[sprache]}
        </h1>
        <p className="max-w-xl text-xl leading-relaxed text-slate-600 dark:text-slate-400">{next.kurz[sprache]}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <ButtonLink href={`#/${next.id}${step ? '/' + step.id : ''}`} groesse="gross">
            {t.weiterLernen}
          </ButtonLink>
          <span className="text-sm text-slate-600 dark:text-slate-400">{step ? t.schrittVon(step.position, step.total) : t.dauer(next.dauer)}</span>
        </div>
        <div className="max-w-sm space-y-2 border-t border-slate-200 pt-5 text-sm dark:border-slate-800">
          <a href={courseHref(part.id)} className="block w-fit font-semibold underline-offset-2 hover:underline">
            {part.titel[sprache]}
          </a>
          <ProgressBar done={done} total={part.kapitel.length} label={t.kursFortschritt(done, part.kapitel.length)} />
          <p className="text-slate-600 dark:text-slate-400">{t.kursFortschritt(done, part.kapitel.length)}</p>
        </div>
      </div>
      <CourseArt course={part.id} className="w-full max-md:hidden" />
    </div>
  )
}

/** One course on its path. The whole row is the link; a started course shows its progress. */
function CourseRow({ part, completed, language }: { part: Teil; completed: string[]; language: 'de' | 'en' }) {
  const t = useTexte()
  const total = part.kapitel.length
  const done = part.kapitel.filter((k) => completed.includes(k.id)).length
  return (
    <a href={courseHref(part.id)} className="group grid grid-cols-[6rem_minmax(0,1fr)] gap-x-5 rounded-xl py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-7">
      <CourseArt course={part.id} className="w-full self-start transition group-hover:bg-brand-200 dark:group-hover:bg-brand-900/60" />
      <span className="min-w-0 self-center">
        <h3 className="text-xl leading-tight font-bold group-hover:text-brand-700 group-hover:underline group-hover:underline-offset-4 dark:group-hover:text-brand-300">
          {part.kurztitel[language]}
        </h3>
        <span className="mt-1.5 block max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">{part.beschreibung[language]}</span>
        <span className="mt-2 block text-sm text-slate-600 dark:text-slate-400">
          {t.teil} {part.nummer}
          {isProjectPart(part.id) && `, ${t.projektAbzeichen}`}, {t.kursUmfang(total, hoursOf(part.kapitel))}
        </span>
        {done > 0 && (
          <span className="mt-3 flex max-w-sm items-center gap-3 text-sm">
            <span className="flex-1">
              <ProgressBar done={done} total={total} label={t.kursFortschritt(done, total)} />
            </span>
            <span className="font-semibold text-brand-700 tabular-nums dark:text-brand-300">{done === total ? t.legende.fertig : `${done}/${total}`}</span>
          </span>
        )}
      </span>
    </a>
  )
}

function EditorTips() {
  const t = useTexte()
  return (
    <section>
      <h2 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">{t.editorTippsTitel}</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <Taste>{t.strg}</Taste> + <Taste>Enter</Taste> {t.tippAusfuehren}
        </li>
        <li>
          {t.tippVorschlaege} <Taste>{t.strg}</Taste> + <Taste>{t.leertaste}</Taste> {t.tippVorschlaegeOeffnen}
        </li>
        <li>{t.tippSpeichern}</li>
        <li>
          <Taste>Tab</Taste> {t.tippTab} <Taste>Esc</Taste> {t.tippTabVerlassen}
        </li>
      </ul>
    </section>
  )
}

/** Reset in two steps instead of confirm(): the course teaches confirm() as an example, in the app it would be a bad one. */
function ResetProgress() {
  const t = useTexte()
  const { allesZuruecksetzen } = useFortschritt()
  const [sure, setSure] = useState(false)

  return (
    <section>
      <h2 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">{t.fortschrittTitel}</h2>
      <p className="mb-3 max-w-2xl">{t.fortschrittText}</p>
      <Button
        variante={sure ? 'gefahr' : 'sekundaer'}
        onClick={() => {
          if (!sure) return setSure(true)
          allesZuruecksetzen()
          setSure(false)
        }}
      >
        {sure ? t.wirklichZuruecksetzen : t.fortschrittZuruecksetzen}
      </Button>
    </section>
  )
}
