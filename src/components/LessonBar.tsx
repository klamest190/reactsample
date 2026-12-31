import { alleKapitel, type KapitelMitTeil } from '../course/course'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { Icon } from './Icon'
import { ProgressMark } from './ProgressMark'
import { Button, ButtonLink } from './Ui'

/** Icon-only link to the neighbouring chapter. The title says where it leads. */
function StepLink({ chapter, label, icon }: { chapter?: KapitelMitTeil; label: string; icon: 'pfeilLinks' | 'pfeilRechts' }) {
  const { sprache } = useSprache()
  if (!chapter) return null
  const name = `${label}: ${chapter.nummer} ${chapter.titel[sprache]}`
  return (
    <ButtonLink variante="sekundaer" href={'#/' + chapter.id} aria-label={name} title={name} className="w-9 shrink-0 px-0! pointer-coarse:w-11">
      <Icon name={icon} className="size-4" />
    </ButtonLink>
  )
}

/**
 * The bar at the bottom of a lesson: back, forward, where in the course, and the one next step.
 * It stays in view, so nobody has to scroll to the end of a long chapter to go on.
 */
export function LessonBar({
  chapter,
  isDone,
  setDone,
  navigate,
}: {
  chapter: KapitelMitTeil
  isDone: boolean
  setDone: (value: boolean) => void
  navigate: (id: string) => void
}) {
  const t = useTexte()
  const { sprache } = useSprache()
  const index = alleKapitel.indexOf(chapter)
  const previous = alleKapitel[index - 1]
  const next = alleKapitel[index + 1]
  const siblings = chapter.teil.kapitel
  const position = siblings.findIndex((k) => k.id === chapter.id) + 1

  return (
    <nav
      aria-label={t.kapitelBlaettern}
      className="sticky bottom-0 z-30 flex min-h-16 items-center gap-2 border-t border-slate-200 bg-white px-4 py-2 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-950"
    >
      <StepLink chapter={previous} label={t.zurueck} icon="pfeilLinks" />
      <StepLink chapter={next} label={t.weiter} icon="pfeilRechts" />
      <p className="ml-2 hidden min-w-0 truncate text-sm text-slate-600 md:block dark:text-slate-400">
        {chapter.teil.kurztitel[sprache]}, {t.kapitelVon(position, siblings.length)}
      </p>
      <div className="ml-auto flex items-center gap-3">
        {isDone ? (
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
    </nav>
  )
}
