import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { checkPython, onPythonReady, pythonReady, PythonTimeout, runPython, startPython, TIMEOUT_S } from '../python/client'
import { pythonTests } from '../python/contents'
import type { PythonRun } from '../python/engine'
import { useDelayedCheck } from './editorChecks'
import { Console, EditorFrame, TestResults } from './EditorFrame'
import type { PythonProps } from './TryIt'
import { useEditor, useOnMount } from './useEditor'

/**
 * The Python editor of part 13: real CPython (Pyodide) in a worker, see src/python/.
 *
 * Every run starts with a fresh module and an empty working directory. Syntax errors are marked
 * while typing; an exception shows the original traceback and marks its line.
 */

const TEXTS = {
  de: {
    starting: 'Python startet … (beim ersten Mal wird es geladen, einige MB)',
    empty: 'Keine Ausgabe. Nutze print(…), um Werte anzuzeigen.',
    timeout: `Abgebrochen: Das Programm lief länger als ${TIMEOUT_S} Sekunden - vielleicht eine Endlosschleife? Python wurde neu gestartet.`,
    crashed: (m: string) => `Python ist abgestürzt: ${m}`,
  },
  en: {
    starting: 'Python is starting … (the first time it is downloaded, a few MB)',
    empty: 'No output. Use print(…) to show values.',
    timeout: `Stopped: the program ran for more than ${TIMEOUT_S} seconds - an endless loop, perhaps? Python was restarted.`,
    crashed: (m: string) => `Python crashed: ${m}`,
  },
}

export function TryItPython(props: PythonProps) {
  const { id, tests, setup } = props
  const { sprache: language } = useSprache()
  const t = TEXTS[language]
  const ui = useTexte()
  const { code, frame } = useEditor(props)
  const [outcome, setOutcome] = useState<PythonRun | null>(null)
  // Examples start running right away (see useOnMount below), exercises wait for the button.
  const [running, setRunning] = useState(!tests)
  const ready = useSyncExternalStore(onPythonReady, pythonReady)
  // Only the newest run may show its result - an older one can finish later.
  const latest = useRef(0)
  const [ranCode, setRanCode] = useState('')

  async function start(source: string, withTests: boolean) {
    const number = ++latest.current
    let run: PythonRun
    try {
      run = await runPython({ code: source, setup, language, tests: withTests ? pythonTests(tests, language) : undefined })
    } catch (e) {
      const text = e instanceof PythonTimeout ? t.timeout : t.crashed(e instanceof Error ? e.message : String(e))
      run = { lines: [{ type: 'exception', text }], results: null, error: null }
    }
    if (number !== latest.current) return
    setOutcome(run)
    setRanCode(source)
    setRunning(false)
  }

  useOnMount(() => {
    startPython()
    if (!tests) void start(code, false)
  })

  // The syntax check runs shortly after the last key press; the line of an exception stays marked
  // until the code changes.
  const syntax = useDelayedCheck(code, ready ? checkPython : null)
  const markers = useMemo(() => {
    if (syntax?.length) return syntax
    const error = outcome?.error
    if (!error?.line || ranCode !== code) return undefined
    const line = code.split('\n')[error.line - 1] ?? ''
    return [{ line: error.line, column: line.length - line.trimStart().length, length: line.trim().length || 1, text: error.short, code: 0 }]
  }, [syntax, outcome, ranCode, code])

  const testBlock = <TestResults id={id} results={outcome?.results ?? null} />
  const waiting = !ready && (running || !tests) ? t.starting : running ? ui.laeuft : ui.uebungStart
  const consoleBlock = <Console lines={outcome?.lines ?? []} emptyText={outcome ? t.empty : waiting} />

  return (
    <EditorFrame
      {...frame}
      kind="Python"
      markers={markers}
      running={running}
      run={(c) => {
        setRunning(true)
        void start(c ?? code, true)
      }}
      areas={[
        { id: 'output', title: ui.konsole, icon: 'kolben', content: consoleBlock },
        { id: 'tests', title: ui.reiterTests, icon: 'kreisHaken', content: testBlock, empty: !outcome?.results },
      ]}
    >
      {testBlock}
      {consoleBlock}
    </EditorFrame>
  )
}
