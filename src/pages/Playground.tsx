import { useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { Aufklapppfeil, Button, KARTE, KLEBT_LG } from '../components/Ui'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { kurs } from '../course/course'
import { playgrounds } from '../course/playground'
import { bausteinSchritte } from '../course/playground/locations'
import type { Baustein, PlaygroundDaten } from '../course/playground/types'
import type { EditorControl } from '../learning/CodeEditor'
import { TryIt, type TryItProps } from '../learning/TryIt'

/** Scrolls the row of courses - only the row, not the page. */
const showInRow = (link: HTMLAnchorElement | null) => {
  const row = link?.parentElement
  if (link && row) row.scrollLeft = link.offsetLeft - row.offsetLeft - 16
}

/**
 * Playground: frei programmieren - ein Editor pro Kursteil, ohne Aufgabe und ohne Tests.
 *
 * Damit man nicht vor einem leeren Blatt sitzt, gibt es links Bausteine (ein Klick fügt
 * sie ein) und oben Vorlagen (ersetzen den ganzen Code). Beides läuft über das Textfeld
 * des Editors, deshalb macht Strg+Z jeden Klick rückgängig.
 *
 * Der Code wird wie bei jedem TryIt pro id im localStorage gespeichert - also einmal pro Teil.
 */
export function Playground({ teil }: { teil?: string }) {
  const daten = playgrounds.find((p) => p.teil === teil) ?? playgrounds[0]
  const t = useTexte()
  const { sprache } = useSprache()

  return (
    // Full width: here the space belongs to the editor.
    <div className="space-y-4 px-4 py-6 sm:px-6 lg:px-8">
      <header className="space-y-4">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{t.playgroundKopf}</h1>
          <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">{t.playgroundText}</p>
        </div>
        <nav aria-label={t.playgroundTeile} className="flex gap-x-5 overflow-x-auto border-b border-slate-200 md:flex-wrap dark:border-slate-800">
          {playgrounds.map((p) => {
            const kursTeil = kurs.find((k) => k.id === p.teil)!
            const aktiv = p === daten
            return (
              <a
                key={p.teil}
                // On phones the row scrolls: start with the current course in view.
                ref={aktiv ? showInRow : undefined}
                href={'#/playground/' + p.teil}
                aria-current={aktiv ? 'page' : undefined}
                className={`flex min-h-11 shrink-0 items-center border-b-2 text-sm font-medium transition ${
                  aktiv
                    ? 'border-brand-600 text-brand-700 dark:border-brand-400 dark:text-brand-300'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white'
                }`}
              >
                {kursTeil.kurztitel[sprache]}
              </a>
            )
          })}
        </nav>
      </header>

      {/* key: Beim Teilwechsel startet alles frisch - Editor, Filter, aufgeklappte Gruppen. */}
      <Arbeitsflaeche key={daten.teil} daten={daten} />
    </div>
  )
}

function Arbeitsflaeche({ daten }: { daten: PlaygroundDaten }) {
  const t = useTexte()
  const { sprache } = useSprache()
  const editorRef = useRef<EditorControl>(null)
  const [filter, setFilter] = useState('')
  // Building blocks collapsed or expanded - remembered so the choice survives a part switch.
  const [blocksOpen, setBlocksOpen] = useLocalStorage('lernpfad-bausteine-offen', true)
  const kursTeil = kurs.find((k) => k.id === daten.teil)!

  function bausteinEinfuegen(baustein: Baustein) {
    const editor = editorRef.current
    if (!editor) return
    editor.insert(bausteinSchritte(baustein, editor.stand()))
    editor.run()
  }

  function vorlageLaden(code: string) {
    const editor = editorRef.current
    if (!editor) return
    editor.replace(code)
    editor.run()
  }

  // Filter über Titel, Erklärung und Code - "map" findet also auch Bausteine, die map benutzen.
  const suche = filter.trim().toLowerCase()
  const gruppen = daten.gruppen
    .map((g) => ({
      ...g,
      bausteine: suche
        ? g.bausteine.filter((b) =>
            [b.titel[sprache], b.info[sprache], b.code, g.titel[sprache]].some((text) => text.toLowerCase().includes(suche)),
          )
        : g.bausteine,
    }))
    .filter((g) => g.bausteine.length > 0)

  const start = daten.vorlagen[0].code
  const gemeinsam = {
    id: 'playground-' + daten.teil,
    code: start,
    heading: t.playgroundKopf,
    title: kursTeil.kurztitel[sprache],
    editorRef,
    maxLines: 34,
    // Workspace: Monaco, output in tabs, status bar (see EditorFrame / EditorWorkspace).
    workspace: true,
  }

  return (
    <div className="space-y-4">
      {/* Vorlagen */}
      <section aria-labelledby="vorlagen-titel" className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 id="vorlagen-titel" className="text-sm font-semibold">
          {t.vorlagen}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {daten.vorlagen.map((v) => (
            <li key={v.titel.en}>
              <Button variante="sekundaer" onClick={() => vorlageLaden(v.code)} title={v.info[sprache]}>
                {v.titel[sprache]}
              </Button>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-600 dark:text-slate-400">{t.vorlageHinweis}</p>
      </section>

      {daten.hinweis && (
        <p className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
          <Icon name="info" className="mt-0.5 size-4" />
          <span>{daten.hinweis[sprache]}</span>
        </p>
      )}

      <div
        className={`grid gap-4 lg:items-start ${blocksOpen ? 'lg:grid-cols-[17rem_minmax(0,1fr)]' : 'lg:grid-cols-[2.5rem_minmax(0,1fr)]'}`}
      >
        {/* Collapsed, only a narrow bar with the toggle is left. */}
        {!blocksOpen && (
          <aside className={`${KARTE} ${KLEBT_LG} flex items-center max-lg:order-last justify-center p-1 lg:flex-col lg:py-3`}>
            <button
              onClick={() => setBlocksOpen(true)}
              aria-label={t.bausteineAusklappen}
              title={t.bausteineAusklappen}
              className="flex items-center gap-2 rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Icon name="puzzle" className="size-4" />
              <span className="lg:hidden">{t.bausteine}</span>
            </button>
          </aside>
        )}
        {/* Bausteine */}
        {blocksOpen && (
          <aside
            aria-labelledby="bausteine-titel"
            // On small screens the editor comes first, the blocks below it.
            className={`${KARTE} ${KLEBT_LG} max-lg:order-last lg:flex lg:flex-col`}
          >
            <div className="space-y-2 border-b border-slate-200 p-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <h2 id="bausteine-titel" className="flex flex-1 items-center gap-2 text-sm font-semibold">
                  <Icon name="puzzle" className="size-4 text-brand-600 dark:text-brand-400" />
                  {t.bausteine}
                </h2>
                <button
                  onClick={() => setBlocksOpen(false)}
                  aria-label={t.bausteineEinklappen}
                  title={t.bausteineEinklappen}
                  className="rounded p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <Icon name="pfeilLinks" className="size-4" />
                </button>
              </div>
              <input
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder={t.bausteinFilter}
                aria-label={t.bausteinFilter}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950"
              />
              <p className="text-xs leading-snug text-slate-500 dark:text-slate-400">{t.bausteinHinweis}</p>
            </div>

            <div className="max-h-96 overflow-y-auto p-2 lg:max-h-none lg:flex-1">
              {gruppen.length === 0 && <p className="p-2 text-sm text-slate-500 dark:text-slate-400">{t.keineBausteine}</p>}
              {gruppen.map((g, i) => (
                // Beim Filtern alle Treffer zeigen, sonst nur die erste Gruppe offen.
                <details key={g.titel.en + (suche ? ':suche' : '')} open={Boolean(suche) || i === 0} className="group mb-1">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                    <span className="transition group-open:rotate-90">
                      <Aufklapppfeil offen={false} />
                    </span>
                    <span className="flex-1">{g.titel[sprache]}</span>
                    <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">{g.bausteine.length}</span>
                  </summary>
                  <ul className="mt-1 space-y-1 pl-1">
                    {g.bausteine.map((b) => (
                      <li key={b.titel.en} className="flex items-start gap-1">
                        <button
                          onClick={() => bausteinEinfuegen(b)}
                          aria-label={t.bausteinEinfuegen(b.titel[sprache])}
                          className="min-w-0 flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-left transition hover:border-brand-400 hover:bg-brand-50 dark:border-slate-800 dark:hover:border-brand-600 dark:hover:bg-brand-500/10"
                        >
                          <span className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-code font-semibold">{b.titel[sprache]}</span>
                            {t.orte[b.ort] && (
                              <span className="rounded bg-slate-100 px-1 text-3xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {t.orte[b.ort]}
                                {b.nutzung ? ' ' + t.mitNutzung : ''}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-slate-500 dark:text-slate-400">{b.info[sprache]}</span>
                        </button>
                        {b.kapitel && (
                          <a
                            href={'#/' + b.kapitel}
                            title={t.bausteinKapitel}
                            aria-label={`${t.bausteinKapitel}: ${b.titel[sprache]}`}
                            className="mt-1 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-800"
                          >
                            <Icon name="buch" className="size-3.5" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </aside>
        )}

        {/* Editor mit Ausgabe */}
        <div className="min-w-0">
          {/* Ein Editor für jeden Modus; JavaScript zeigt dazu die Vorschau, damit DOM-Code sichtbar wird. */}
          <TryIt {...({ ...gemeinsam, mode: daten.mode, preview: daten.mode === 'js' || undefined } as TryItProps)} />
        </div>
      </div>
    </div>
  )
}
