import { Icon, TeilSymbol } from '../components/Icon'
import { BEREICH_STIL } from '../components/partStyle'
import { StationDot } from '../components/StationDot'
import { ButtonLink } from '../components/Ui'
import { KapitelChip, Verweis } from '../components/ChapterLink'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { alleKapitel, type ProjectPartId } from '../course/course'
import { LocalGuide } from '../course/apiProject/LocalGuide'

/**
 * Überblick über ein Projekt (ToDo-App oder ToDo-API): alle Schritte mit ihrem Vorwissen, drawn like a line of the
 * route map on the start page - one station per step, the travelled stretch solid, the rest dashed.
 * Nichts ist gesperrt - man kann bei jedem Schritt einsteigen.
 */
export function ProjektUebersicht({ projekt, erledigt }: { projekt: ProjectPartId; erledigt: string[] }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const schritte = alleKapitel.filter((k) => k.teil.id === projekt)
  const ids = new Set(schritte.map((k) => k.id))
  const area = schritte[0].teil.bereich
  const style = BEREICH_STIL[area]
  // The first open step - "you are here" and the target of the button. -1: everything done.
  const next = schritte.findIndex((k) => !erledigt.includes(k.id))
  const start = Math.max(next, 0)

  return (
    <div className="max-w-3xl space-y-10 wide:max-w-none">
      <header className="max-w-3xl space-y-4">
        <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
          <TeilSymbol teil={projekt} groesse="gross" />
          {t.projekte[projekt].titel}
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">{t.projekte[projekt].text}</p>
        <ButtonLink href={'#/' + schritte[start].id} groesse="gross">
          {start === 0 ? t.projektStarten : t.projektWeiter(start + 1)}
        </ButtonLink>
      </header>

      <ol>
        {schritte.map((schritt, i) => {
          const fertig = erledigt.includes(schritt.id)
          // Nur Kapitel als Vorwissen zeigen - der vorherige Schritt ist durch die Reihenfolge klar.
          const vorwissen = schritt.grundlagen.filter((id) => !ids.has(id))
          return (
            <li key={schritt.id} className="relative pb-8 pl-11 last:pb-0 wide:grid wide:grid-cols-2 wide:gap-x-12">
              {i < schritte.length - 1 && (
                <span
                  aria-hidden
                  className={`absolute top-4 -bottom-4 left-4 -translate-x-1/2 border-l-4 ${fertig ? '' : 'border-dashed'} ${style.rand}`}
                />
              )}
              <span className="absolute top-0 left-0 flex size-8 items-center justify-center">
                <StationDot area={area} state={fertig ? 'done' : 'open'} here={i === next} />
              </span>
              <a href={'#/' + schritt.id} className="group block rounded-lg">
                <span className="flex min-h-8 flex-wrap items-center gap-x-3">
                  <span className="font-semibold group-hover:underline">
                    <span className="sr-only">{t.schrittNr(i + 1)}: </span>
                    <span aria-hidden className="mr-2 text-slate-500 tabular-nums dark:text-slate-400">
                      {i + 1}
                    </span>
                    {schritt.titel[sprache]}
                    {fertig && <span className="sr-only"> ({t.erledigt})</span>}
                  </span>
                  {i === next && <span className={`text-sm font-semibold ${style.text}`}>{t.duBistHier}</span>}
                  <span className="flex items-center gap-1.5 text-sm text-slate-600 sm:ml-auto dark:text-slate-400">
                    <Icon name="uhr" className="size-3.5" /> {t.dauer(schritt.dauer)}
                  </span>
                </span>
                <span className="mt-0.5 block text-sm text-slate-600 dark:text-slate-400">{schritt.kurz[sprache]}</span>
              </a>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 wide:mt-1 wide:self-start">
                <span className="text-xs text-slate-500 dark:text-slate-400">{t.vorwissen}:</span>
                {vorwissen.map((id) => (
                  <KapitelChip key={id} id={id} />
                ))}
              </div>
            </li>
          )
        })}
      </ol>

      {projekt === 'api-projekt' ? (
        <LocalGuide />
      ) : (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <Icon name="laptop" className="mr-1.5 inline size-4 align-[-3px]" />
          <Verweis id="praxis-lokal" />
          {t.projektLokal}
        </p>
      )}
    </div>
  )
}
