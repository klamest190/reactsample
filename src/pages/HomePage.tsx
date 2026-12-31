import { useState } from 'react'
import { CodeWindow } from '../components/CodeWindow'
import { Icon, TeilSymbol } from '../components/Icon'
import { ProgressBar } from '../components/ProgressMark'
import { progressState } from '../components/progressState'
import { BAND, Button, ButtonLink, PAGE, Taste } from '../components/Ui'
import { useFortschritt } from '../context/ProgressContext'
import { alleKapitel, BEREICHE, courseHref, hoursOf, isProjectPart, kurs, type Teil } from '../course/course'
import { useSprache, useTexte } from '../i18n/LanguageContext'

/**
 * Start page: the next lesson on top, below it the catalogue with all courses by area.
 *
 * New here: the band says what this is. Once a chapter is completed, it turns into "Continue
 * with …" - the title of the page is then the next lesson itself.
 */
export function Startseite({ erledigt }: { erledigt: string[] }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const next = alleKapitel.find((k) => !erledigt.includes(k.id))
  const started = erledigt.length > 0

  return (
    <>
      <section className={BAND}>
        <div className={`${PAGE} grid items-center gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16 lg:py-14`}>
          {started && next ? <Continue next={next} completed={erledigt} /> : <Welcome allDone={!next} />}
          <CodeWindow course={next?.teil.id ?? 'python'} className="hidden md:block" />
        </div>
      </section>

      <div className={`${PAGE} space-y-14 py-12`}>
        {BEREICHE.map((area) => {
          const courses = kurs.filter((part) => part.bereich === area)
          return (
            <section key={area} id={'bereich-' + area} aria-labelledby={`bereich-${area}-titel`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 id={`bereich-${area}-titel`} className="text-2xl font-bold tracking-tight">
                  {t.bereiche[area].titel}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t.kursGroesse(courses.length, hoursOf(courses.flatMap((part) => part.kapitel)))}
                </p>
              </div>
              {/* Four courses stand two by two - in three columns the last one would be alone. */}
              <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${courses.length % 3 === 1 ? '' : 'lg:grid-cols-3'}`}>
                {courses.map((part) => (
                  <li key={part.id}>
                    <CourseCard part={part} completed={erledigt} language={sprache} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        <section aria-labelledby="so-lernst-du">
          <h2 id="so-lernst-du" className="text-2xl font-bold tracking-tight">
            {t.soLernstDu}
          </h2>
          <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.schritte.map((s) => (
              <li key={s.icon} className="flex gap-3">
                <Icon name={s.icon} className="mt-0.5 size-5 text-brand-600 dark:text-brand-400" />
                <span>
                  <span className="block font-semibold">{s.titel}</span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{s.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-10 border-t border-slate-200 pt-10 text-sm leading-relaxed text-slate-600 lg:grid-cols-2 dark:border-slate-800 dark:text-slate-400">
          <EditorTips />
          <ResetProgress />
        </div>
      </div>
    </>
  )
}

function Welcome({ allDone }: { allDone: boolean }) {
  const t = useTexte()
  return (
    <div className="space-y-6">
      <h1 className="max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">{allDone ? t.allesGeschafft : t.heroTitel}</h1>
      <p className="max-w-xl text-xl leading-relaxed text-slate-300">{t.heroText}</p>
      <div className="flex flex-wrap items-center gap-3">
        {!allDone && (
          <ButtonLink href={'#/' + alleKapitel[0].id} groesse="gross">
            {t.jetztStarten}
          </ButtonLink>
        )}
        <Button variante="dunkel" groesse="gross" onClick={() => document.getElementById('bereich-' + BEREICHE[0])?.scrollIntoView()}>
          {t.kurseAnsehen}
        </Button>
      </div>
      <p className="text-sm text-slate-300">{t.kursUmfang(alleKapitel.length, hoursOf(alleKapitel))}</p>
    </div>
  )
}

function Continue({ next, completed }: { next: (typeof alleKapitel)[number]; completed: string[] }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const part = next.teil
  const done = part.kapitel.filter((k) => completed.includes(k.id)).length
  return (
    <div className="space-y-6">
      <h1 className="max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {t.weiterMit} {next.titel[sprache]}
      </h1>
      <p className="max-w-xl text-xl leading-relaxed text-slate-300">{next.kurz[sprache]}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <ButtonLink href={'#/' + next.id} groesse="gross">
          {t.weiterLernen}
        </ButtonLink>
        <span className="flex items-center gap-1.5 text-sm text-slate-300">
          <Icon name="uhr" className="size-4" />
          {t.dauer(next.dauer)}
        </span>
      </div>
      <div className="max-w-sm space-y-2 text-sm">
        <a href={courseHref(part.id)} className="flex items-center gap-2.5 font-semibold hover:underline">
          <TeilSymbol teil={part.id} onDark />
          {part.titel[sprache]}
        </a>
        <ProgressBar done={done} total={part.kapitel.length} label={t.kursFortschritt(done, part.kapitel.length)} onDark />
        <p className="text-slate-300">{t.kursFortschritt(done, part.kapitel.length)}</p>
      </div>
    </div>
  )
}

/** One course in the catalogue. The whole card is the link; a started course shows its progress. */
function CourseCard({ part, completed, language }: { part: Teil; completed: string[]; language: 'de' | 'en' }) {
  const t = useTexte()
  const total = part.kapitel.length
  const done = part.kapitel.filter((k) => completed.includes(k.id)).length
  const state = progressState(done, total)
  return (
    <a
      href={courseHref(part.id)}
      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-400"
    >
      <div className="flex items-center gap-3">
        <TeilSymbol teil={part.id} groesse="gross" />
        <div className="min-w-0">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t.teil} {part.nummer}
            {isProjectPart(part.id) && `, ${t.projektAbzeichen}`}
          </p>
          <h3 className="text-lg leading-tight font-bold group-hover:text-brand-700 dark:group-hover:text-brand-300">{part.kurztitel[language]}</h3>
        </div>
      </div>
      <span className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{part.beschreibung[language]}</span>
      <span className="mt-4 flex items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-400">
        {t.kursUmfang(total, hoursOf(part.kapitel))}
        {state !== 'open' && (
          <span className="font-semibold text-brand-700 tabular-nums dark:text-brand-300">
            {state === 'done' ? t.legende.fertig : `${done}/${total}`}
          </span>
        )}
      </span>
      {state === 'started' && (
        <span className="mt-2">
          <ProgressBar done={done} total={total} label={t.kursFortschritt(done, total)} />
        </span>
      )}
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
