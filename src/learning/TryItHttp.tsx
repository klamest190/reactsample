import { useMemo, useState } from 'react'
import { Icon } from '../components/Icon'
import { focusableWhenScrolling } from '../components/scrollFocus'
import { useSprache, useTexte } from '../i18n/LanguageContext'
import { detectsBugs, runHttpTests, type HttpTestReport } from '../spring/httpTests'
import { reason } from '../spring/http'
import { EditorFrame, TestResults } from './EditorFrame'
import { HighlightedCode } from './highlight'
import type { HttpTestProps } from './TryIt'
import { useEditor } from './useEditor'

/**
 * Writing tests for an API (part 12): requests with expected answers in `.http` notation, run against
 * the finished API and against versions with one bug each (src/spring/httpTests.ts).
 */

const TEXTS = {
  de: {
    run: 'Tests starten',
    green: 'Deine Tests sind mit der richtigen API grün',
    api: 'Die API, die du testest (nur lesen)',
    start: 'Starte mit ▶ - deine Anfragen laufen dann gegen die richtige und gegen jede fehlerhafte API.',
    yours: 'Deine Anfragen',
    none: 'Noch keine Erwartung gefunden. Schreib unter eine Anfrage zum Beispiel → 201',
    line: (n: number) => `Zeile ${n}`,
    noExpectation: 'ohne Erwartung',
    failed: 'Die API ist nicht gestartet:',
    ok: 'Erwartung erfüllt',
    wrong: 'Erwartung nicht erfüllt',
  },
  en: {
    run: 'Run tests',
    green: 'Your tests are green with the correct API',
    api: 'The API you are testing (read only)',
    start: 'Start with ▶ - your requests then run against the correct and against every faulty API.',
    yours: 'Your requests',
    none: 'No expectation found yet. Write one below a request, for example → 201',
    line: (n: number) => `line ${n}`,
    noExpectation: 'no expectation',
    failed: 'The API did not start:',
    ok: 'expectation met',
    wrong: 'expectation not met',
  },
}

export function TryItHttp(props: HttpTestProps) {
  const { id, api, variants, properties } = props
  const { sprache: language } = useSprache()
  const ui = useTexte()
  const t = TEXTS[language]
  const { code, frame } = useEditor(props)
  const [report, setReport] = useState<HttpTestReport | null>(null)
  const [detected, setDetected] = useState<boolean[]>([])

  function run(source: string) {
    const options = { language, properties }
    setReport(runHttpTests(source, api, options))
    setDetected(detectsBugs(source, variants, options))
  }

  const results = useMemo(() => {
    if (!report) return null
    return [
      { name: t.green, ok: report.passed, message: report.steps.some((s) => s.ok !== null) ? (report.steps.find((s) => s.ok === false)?.text ?? '') : t.none },
      ...variants.map((variant, i) => ({
        name: ui.fehlerErkannt(variant.name[language]),
        // Tests that already fail with the correct API prove nothing.
        ok: report.passed && detected[i],
        message: detected[i] ? '' : ui.fehlerNichtErkannt,
      })),
    ]
  }, [report, detected, variants, language, ui, t])

  return (
    <EditorFrame
      {...frame}
      kind="Http"
      runLabel={t.run}
      run={(c) => run(c ?? code)}
      above={
        <details className="border-b border-slate-200 dark:border-slate-800">
          <summary className="cursor-pointer px-4 py-1.5 text-xs text-slate-600 pointer-coarse:py-3 dark:text-slate-400">
            <Icon name="datei" className="mr-1.5 inline size-3.5 align-[-2px]" />
            {t.api}
          </summary>
          <pre ref={focusableWhenScrolling} className="max-h-96 overflow-auto border-t border-slate-200 px-4 py-3 font-mono text-code leading-5 dark:border-slate-800">
            <code>
              <HighlightedCode code={api} language="code" />
            </code>
          </pre>
        </details>
      }
    >
      <TestResults id={id} results={results} />
      {report ? <Requests report={report} /> : <p className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{t.start}</p>}
    </EditorFrame>
  )
}

/** Every request with the status that came back - and what was wrong with the expectation. */
function Requests({ report }: { report: HttpTestReport }) {
  const { sprache: language } = useSprache()
  const t = TEXTS[language]
  if (report.error) {
    return (
      <p className="px-4 py-3 text-sm whitespace-pre-wrap text-rose-700 dark:text-rose-400">
        {t.failed} {report.error}
      </p>
    )
  }
  if (!report.steps.length) return <p className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{t.none}</p>
  return (
    <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-800">
      <h4 className="mb-2 text-xs font-semibold">{t.yours}</h4>
      <ol className="space-y-1.5 font-mono text-code leading-5">
        {report.steps.map((s) => (
          <li key={s.line} className="flex gap-2">
            {s.ok === null ? (
              <span aria-hidden className="mt-2 mr-1 ml-1 size-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-600" />
            ) : (
              <span className={s.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                <Icon name={s.ok ? 'haken' : 'kreisKreuz'} className="mt-0.5 size-3.5" />
                <span className="sr-only">{s.ok ? t.ok : t.wrong}</span>
              </span>
            )}
            <span className="min-w-0 flex-1 wrap-anywhere">
              {s.text} <span className="text-slate-600 dark:text-slate-400">→ {s.status} {reason(s.status)}</span>
              {s.ok === null && <span className="ml-2 font-sans text-xs text-slate-500 dark:text-slate-400">({t.noExpectation})</span>}
              {s.message && (
                <span className="block text-rose-700 dark:text-rose-400">
                  {t.line(s.line)}: {s.message}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
