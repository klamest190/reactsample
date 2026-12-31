import { KapitelChip, Verweis } from '../components/ChapterLink'
import { CourseArt } from '../components/CourseArt'
import { Icon } from '../components/Icon'
import { ProgressBar, ProgressMark } from '../components/ProgressMark'
import { ButtonLink, KARTE, PAGE } from '../components/Ui'
import { LocalGuide } from '../course/apiProject/LocalGuide'
import { courseHref, alleKapitel, hoursOf, isProjectPart, prerequisiteParts, type Teil } from '../course/course'
import { unitsOf } from '../course/units'
import { useSprache, useTexte } from '../i18n/LanguageContext'

/**
 * One course: what it is about, how far you are, its chapters in units. The projects use the same page
 * under their own routes (#/projekt, #/api-projekt) and add the prior knowledge of every step.
 * Nothing is locked - every chapter can be opened at any time.
 */
export function CoursePage({ part, completed }: { part: Teil; completed: string[] }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const project = isProjectPart(part.id) ? part.id : undefined
  const chapters = alleKapitel.filter((k) => k.teil === part)
  const ids = new Set(chapters.map((k) => k.id))
  const done = chapters.filter((k) => completed.includes(k.id)).length
  // The first open chapter - "you are here" and the target of the button. -1: everything done.
  const next = chapters.findIndex((k) => !completed.includes(k.id))
  const start = Math.max(next, 0)
  const buttonText = project
    ? start === 0
      ? t.projektStarten
      : t.projektWeiter(start + 1)
    : next === -1
      ? t.kursWiederholen
      : done === 0
        ? t.kursStarten
        : t.kursWeiter
  const prerequisites = prerequisiteParts(part)

  return (
    <>
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className={`${PAGE} py-6 lg:py-8`}>
          <a href="#" className="inline-flex min-h-6 items-center gap-1.5 text-sm text-slate-600 hover:text-slate-950 hover:underline dark:text-slate-400 dark:hover:text-white">
            <Icon name="pfeilLinks" className="size-4" />
            {t.alleKurse}
          </a>
          <div className="mt-6 grid items-center gap-x-14 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:mb-4">
            <div className="space-y-5">
              <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                {project ? t.projekte[project].titel : part.titel[sprache]}
              </h1>
              <p className="max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
                {project ? t.projekte[project].text : part.beschreibung[sprache]}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <ButtonLink href={'#/' + chapters[start].id} groesse="gross">
                  {buttonText}
                </ButtonLink>
                <span className="text-sm text-slate-600 dark:text-slate-400">{t.kursUmfang(chapters.length, hoursOf(chapters))}</span>
              </div>
              {done > 0 && (
                <div className="max-w-sm space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <ProgressBar done={done} total={chapters.length} label={t.lernfortschritt} />
                  <p>{t.kursFortschritt(done, chapters.length)}</p>
                </div>
              )}
            </div>
            <CourseArt course={part.id} className="w-full max-md:hidden" />
          </div>
        </div>
      </section>

      <div className={`${PAGE} grid items-start gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12`}>
        <section aria-labelledby="kursaufbau" className="min-w-0">
          <h2 id="kursaufbau" className="text-2xl font-bold tracking-tight">
            {t.kursAufbau}
          </h2>
          <div className="mt-6 space-y-10">
            {unitsOf(part).map((unit) => (
              <div key={unit.id}>
                {unit.title && (
                  <h3 className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 text-lg font-bold">
                    {unit.title[sprache]}
                    <span className="text-sm font-normal text-slate-600 dark:text-slate-400">
                      {t.minuten(chapters.filter((k) => unit.chapterIds.includes(k.id)).reduce((sum, k) => sum + k.dauer, 0))}
                    </span>
                  </h3>
                )}
                <ol className={`${KARTE} divide-y divide-slate-200 dark:divide-slate-800`}>
                  {unit.chapterIds.map((id) => {
                    const i = chapters.findIndex((k) => k.id === id)
                    const chapter = chapters[i]
                    const isDone = completed.includes(chapter.id)
                    // Only chapters of other courses - that a step builds on the one before is clear from the order.
                    const knowledge = project ? chapter.grundlagen.filter((id) => !ids.has(id)) : []
                    return (
                      <li key={chapter.id} className="px-4 py-4 sm:px-5">
                        <a href={'#/' + chapter.id} className="group flex gap-4">
                          <span className="pt-0.5">
                            <ProgressMark state={isDone ? 'done' : 'open'} current={i === next} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-baseline gap-x-3">
                              <span className="font-semibold group-hover:text-brand-700 group-hover:underline dark:group-hover:text-brand-300">
                                {project && <span className="sr-only">{t.schrittNr(i + 1)}: </span>}
                                <span className="mr-2 text-slate-600 tabular-nums dark:text-slate-400">{chapter.nummer}</span>
                                {chapter.titel[sprache]}
                                {isDone && <span className="sr-only"> ({t.erledigt})</span>}
                              </span>
                              {i === next && done > 0 && (
                                <span className="text-sm font-semibold text-brand-700 dark:text-brand-300">{t.duBistHier}</span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">{chapter.kurz[sprache]}</span>
                          </span>
                          <span className="hidden shrink-0 text-sm text-slate-600 tabular-nums sm:block dark:text-slate-400">
                            {t.minuten(chapter.dauer)}
                          </span>
                        </a>
                        {knowledge.length > 0 && (
                          <div className="mt-2 ml-9 flex flex-wrap items-center gap-1.5">
                            <span className="text-xs text-slate-600 dark:text-slate-400">{t.vorwissen}:</span>
                            {knowledge.map((id) => (
                              <KapitelChip key={id} id={id} />
                            ))}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <aside className="space-y-8 lg:sticky lg:top-24">
          <section aria-labelledby="kursvorwissen">
            <h2 id="kursvorwissen" className="font-semibold">
              {t.kursVorwissen}
            </h2>
            {prerequisites.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.kursOhneVorwissen}</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {prerequisites.map((other) => (
                  <li key={other.id}>
                    <a href={courseHref(other.id)} className="group flex min-h-9 items-center gap-3 text-sm pointer-coarse:min-h-11">
                      <CourseArt course={other.id} className="w-14" />
                      <span className="flex-1 group-hover:underline">{other.kurztitel[sprache]}</span>
                      {other.kapitel.every((k) => completed.includes(k.id)) && (
                        <>
                          <ProgressMark state="done" />
                          <span className="sr-only">{t.erledigt}</span>
                        </>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
          {part.playground !== false && !project && (
            <section aria-labelledby="kursplayground">
              <h2 id="kursplayground" className="font-semibold">
                {t.kursPlayground}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.playgroundHinweis(part.kurztitel[sprache])}</p>
              <ButtonLink variante="sekundaer" href={'#/playground/' + part.id} className="mt-3">
                <Icon name="spielwiese" className="size-4" />
                {t.zumPlayground}
              </ButtonLink>
            </section>
          )}
          {project === 'projekt' && (
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <Icon name="laptop" className="mr-1.5 inline size-4 align-[-3px]" />
              <Verweis id="praxis-lokal" />
              {t.projektLokal}
            </p>
          )}
        </aside>

        {project === 'api-projekt' && (
          <div className="min-w-0 lg:col-span-2">
            <LocalGuide />
          </div>
        )}
      </div>
    </>
  )
}
