import { useLocalStorage } from '../hooks/useLocalStorage'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { BEREICHE, isProjectPart, kurs, type Bereich } from '../course/course'
import { Icon, TeilSymbol, type IconName } from './Icon'
import { BEREICH_STIL } from './partStyle'
import { StationDot } from './StationDot'
import { Aufklapppfeil, KLEBT_MD, Taste } from './Ui'

/**
 * Kursnavigation: Suche, Nachschlage-Seiten und darunter die Teile des Kurses.
 * Den Playground gibt es nur einmal oben - zwischen den Teilen wechselt man auf der Seite selbst.
 *
 * Damit die Liste bei über 40 Einträgen übersichtlich bleibt, sind die Teile einklappbar.
 * Standard: nur der Teil des aktuellen Kapitels ist offen. Wer selbst auf- oder
 * zuklappt, überschreibt das - gespeichert wird nur die Abweichung vom Standard.
 * Beim Wechsel in einen anderen Teil geht dieser wieder auf, auch wenn man ihn vorher zugeklappt hatte.
 *
 * Die Übersichtsseite eines Projekts steht nicht separat oben, sondern als
 * erster Eintrag im Teil des Projekts - so gibt es jeden Eintrag nur einmal.
 *
 * Die Teile sind in zwei Bereiche gegliedert (Teil.bereich in kurs.ts): Frontend und Backend.
 */

/**
 * Fortschritt eines Teils: noch nichts erledigt = nur die Kapitelzahl (ein leerer Ring
 * sähe aus wie ein Auswahlknopf), angefangen = Ring, fertig = the filled station of the route map.
 */
function Fortschritt({ fertig, gesamt, bereich }: { fertig: number; gesamt: number; bereich: Bereich }) {
  const umfang = 2 * Math.PI * 7
  if (fertig === 0) {
    return (
      <span aria-hidden className="w-4 text-center text-2xs text-slate-500 tabular-nums dark:text-slate-400">
        {gesamt}
      </span>
    )
  }
  if (gesamt > 0 && fertig === gesamt) {
    return <StationDot area={bereich} state="done" size="small" />
  }
  return (
    <svg viewBox="0 0 18 18" aria-hidden className="size-4 -rotate-90">
      <circle cx="9" cy="9" r="7" fill="none" strokeWidth="2.5" className="stroke-slate-200 dark:stroke-slate-700" />
      <circle
        cx="9"
        cy="9"
        r="7"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={`${(fertig / gesamt) * umfang} ${umfang}`}
        className={BEREICH_STIL[bereich].ring}
      />
    </svg>
  )
}

export function Seitenleiste({
  route,
  erledigt,
  offen,
  schliessen,
  sucheOeffnen,
  collapsed,
  onToggle,
}: {
  route: string
  erledigt: string[]
  offen: boolean
  schliessen: () => void
  sucheOeffnen: () => void
  /** From md up: show only a narrow icon bar (the default in the playground). */
  collapsed: boolean
  onToggle: () => void
}) {
  const { sprache } = useSprache()
  const t = useTexte()
  // The route may carry a target inside the page ("hooks-usestate/abschnitt-3"). For the
  // navigation only the page counts - otherwise a jump to a section loses the current chapter.
  const [page] = route.split('/')
  // Überdauert das Neuladen - wer zehn Teile zuklappt, will sie nicht wieder offen vorfinden.
  const [umgeschaltet, setUmgeschaltet] = useLocalStorage<Record<string, { offen: boolean; route: string }>>(
    'lernpfad-teile',
    {},
  )

  const seiten: { href: string; aktiv: boolean; label: string; icon: IconName }[] = [
    { href: '#', aktiv: page === '', label: t.uebersicht, icon: 'start' },
    { href: '#/glossar', aktiv: page === 'glossar', label: t.glossar, icon: 'buch' },
    { href: '#/playground', aktiv: page === 'playground', label: t.playground, icon: 'spielwiese' },
  ]

  // Einträge unterhalb eines Teils: dezent, aktiver Eintrag mit Akzentlinie links.
  const eintragStil = (aktiv: boolean, bereich: Bereich) =>
    `-ml-px flex items-baseline gap-2 rounded-r-md border-l-2 py-1 pr-2 pl-3 text-code leading-snug transition pointer-coarse:py-3 ${
      aktiv
        ? `font-medium ${BEREICH_STIL[bereich].aktiv}`
        : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-slate-100'
    }`

  // Collapsed (desktop): just a narrow bar of icons - in the playground the space should
  // belong to the editor. On mobile this does not exist, there only `offen` counts.
  if (collapsed && !offen) {
    return (
      <nav
        id="kursnavigation"
        aria-label={t.kapitelMenue}
        className={`hidden ${KLEBT_MD} md:flex md:w-10 md:shrink-0 md:flex-col md:items-center md:gap-1 md:pr-2`}
      >
        <button
          onClick={onToggle}
          aria-label={t.navAusklappen}
          title={t.navAusklappen}
          aria-expanded={false}
          aria-controls="kursnavigation"
          className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100"
        >
          <Icon name="pfeilRechts" className="size-4" />
        </button>
        <button
          onClick={sucheOeffnen}
          aria-label={t.sucheOeffnen}
          title={t.sucheOeffnen}
          className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100"
        >
          <Icon name="suche" className="size-4" />
        </button>
        {seiten.map((seite) => (
          <a
            key={seite.href}
            href={seite.href}
            aria-current={seite.aktiv ? 'page' : undefined}
            aria-label={seite.label}
            title={seite.label}
            className={`rounded-lg p-1.5 transition ${
              seite.aktiv
                ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:text-white dark:ring-slate-800'
                : 'text-slate-500 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'
            }`}
          >
            <Icon name={seite.icon} className="size-4" />
          </a>
        ))}
      </nav>
    )
  }

  return (
    <nav
      id="kursnavigation"
      aria-label={t.kapitelMenue}
      // Klicks auf Links sprudeln bis hierher hoch (Event Bubbling) - ein Handler für alle.
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) schliessen()
      }}
      // Mobil: nur sichtbar, wenn das Menü offen ist (dann als Overlay unter der Kopfzeile -
      // top-14.25 ist deren gemessene Höhe). Ab md: immer sichtbar, klebt beim Scrollen.
      className={`${offen ? 'fixed inset-x-0 top-14.25 bottom-0 z-30 block overflow-y-auto bg-slate-50 px-4 py-4 dark:bg-slate-950' : 'hidden'} ${KLEBT_MD} md:block md:w-60 md:shrink-0 md:bg-transparent md:p-0 md:pr-2`}
    >
      <div className="mb-3 hidden justify-end md:flex">
        <button
          onClick={onToggle}
          aria-label={t.navEinklappen}
          title={t.navEinklappen}
          aria-expanded
          aria-controls="kursnavigation"
          className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100"
        >
          <Icon name="pfeilLinks" className="size-4" />
        </button>
      </div>

      <button
        onClick={() => {
          schliessen()
          sucheOeffnen()
        }}
        className="mb-3 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-sm text-slate-500 shadow-xs pointer-coarse:py-3 transition hover:border-brand-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
      >
        <Icon name="suche" className="size-4 text-slate-400" />
        <span className="flex-1">{t.sucheOeffnen}</span>
        <Taste>{t.strg} K</Taste>
      </button>

      <ul className="mb-4 space-y-0.5">
        {seiten.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              aria-current={s.aktiv ? 'page' : undefined}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition pointer-coarse:py-3 ${
                s.aktiv
                  ? 'bg-white font-medium text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:text-white dark:ring-slate-800'
                  : 'text-slate-600 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800/60'
              }`}
            >
              <Icon name={s.icon} className="size-4 text-slate-400" />
              {s.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Zwei Bereiche statt einer langen Liste: erst alles im Browser, dann der Server. */}
      {BEREICHE.map((bereich) => (
        <div key={bereich} className="mb-4 border-t border-slate-200 pt-3 dark:border-slate-800">
          {/* The stroke in the line colour links the area to its line on the start page. */}
          <h2 className="mb-1.5 flex items-center gap-2 px-2.5">
            <span aria-hidden className={`h-1 w-3 shrink-0 rounded-full ${BEREICH_STIL[bereich].linie}`} />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{t.bereiche[bereich].titel}</span>
            <span className="ml-auto truncate text-2xs text-slate-600 dark:text-slate-400">{t.bereiche[bereich].text}</span>
          </h2>
          {kurs.filter((teil) => teil.bereich === bereich).map((teil) => {
            const fertig = teil.kapitel.filter((k) => erledigt.includes(k.id)).length
            const istProjekt = isProjectPart(teil.id)
            const enthaeltAktives = teil.kapitel.some((k) => k.id === page) || (istProjekt && page === teil.id)
            const manuell = umgeschaltet[teil.id]
            const istOffen = manuell && (!enthaeltAktives || manuell.route === page) ? manuell.offen : enthaeltAktives
            const listenId = 'teil-' + teil.id

            return (
              <div key={teil.id} className="mb-0.5">
                <button
                  onClick={() => setUmgeschaltet((alt) => ({ ...alt, [teil.id]: { offen: !istOffen, route: page } }))}
                  aria-expanded={istOffen}
                  aria-controls={listenId}
                  title={`${t.teil} ${teil.nummer}: ${teil.titel[sprache]}, ${fertig}/${teil.kapitel.length} ${t.erledigt}`}
                  className="group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition hover:bg-slate-200/60 pointer-coarse:py-2.5 dark:hover:bg-slate-800/60"
                >
                  <TeilSymbol teil={teil.id} />
                  <span
                    className={`flex-1 text-sm ${enthaeltAktives ? 'font-semibold text-slate-900 dark:text-white' : 'font-medium text-slate-700 dark:text-slate-200'}`}
                  >
                    {teil.kurztitel[sprache]}
                  </span>
                  <span className="sr-only">
                    {fertig}/{teil.kapitel.length} {t.erledigt}
                  </span>
                  <Fortschritt fertig={fertig} gesamt={teil.kapitel.length} bereich={bereich} />
                  <Aufklapppfeil offen={istOffen} />
                </button>

                {istOffen && (
                  <ul id={listenId} className="my-1 ml-5.5 border-l border-slate-200 dark:border-slate-800">
                    {istProjekt && (
                      <li>
                        <a
                          href={'#/' + teil.id}
                          aria-current={page === teil.id ? 'page' : undefined}
                          className={eintragStil(page === teil.id, bereich)}
                        >
                          <Icon name="raster" className="size-3.5 self-center opacity-60" />
                          <span className="flex-1">{t.uebersicht}</span>
                        </a>
                      </li>
                    )}
                    {teil.kapitel.map((k, i) => {
                      const istAktiv = k.id === page
                      const istErledigt = erledigt.includes(k.id)
                      return (
                        <li key={k.id}>
                          <a href={'#/' + k.id} aria-current={istAktiv ? 'page' : undefined} className={eintragStil(istAktiv, bereich)}>
                            <span className="w-4 shrink-0 text-right text-2xs text-slate-600 tabular-nums dark:text-slate-400">
                              {i + 1}
                            </span>
                            <span className="flex-1">{k.titel[sprache]}</span>
                            {istErledigt && (
                              <span className={`self-center ${BEREICH_STIL[bereich].text}`}>
                                <Icon name="haken" className="size-3.5" />
                                <span className="sr-only">{t.erledigt}</span>
                              </span>
                            )}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
