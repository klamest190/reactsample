import { Icon } from '../../components/Icon'
import { useSprache, useTexte } from '../../i18n/LanguageContext'
import { Text } from '../../learning/Text'
import { TryIt } from '../../learning/TryIt'
import type { SchrittMeta } from './meta'
import type { SchrittInhalt } from './steps/types'

/**
 * Eine Seite für alle Projektschritte beider Projekte - the part hands in the steps and their contents.
 * Aufbau: Worum geht es? -> Anforderungen -> Editor mit Tests, Tipps und Lösung.
 */
export function ProjektSchritt({ id, steps, contents }: { id: string; steps: SchrittMeta[]; contents: Record<string, SchrittInhalt> }) {
  const { sprache } = useSprache()
  const t = useTexte()
  const index = steps.findIndex((s) => s.id === id)
  const inhalt = contents[id]
  if (!inhalt) return null

  const absaetze = inhalt.einleitung[sprache].split('\n\n')
  const startHinweis =
    inhalt.start === undefined ? t.schrittStart(index) : id.endsWith('challenge') ? t.schrittStartLeer : t.schrittGeruest

  return (
    <>
      <section className="max-w-3xl space-y-3 leading-relaxed text-slate-700 dark:text-slate-300">
        {absaetze.map((absatz, i) => (
          <p key={i}>
            <Text text={absatz} />
          </p>
        ))}
      </section>

      <section className="space-y-4">
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900 dark:bg-amber-950/30">
          <h2 className="mb-2 flex items-center gap-2 font-semibold">
            <Icon name="liste" className="size-4 text-amber-600 dark:text-amber-400" />
            {t.anforderungen}
          </h2>
          <ul className="space-y-1.5 text-sm">
            {inhalt.anforderungen[sprache].map((anforderung, i) => (
              <li key={i} className="flex gap-2">
                <Icon name="kaestchen" className="mt-0.5 size-4 text-amber-500 dark:text-amber-400" />
                <span className="min-w-0 wrap-anywhere">
                  <Text text={anforderung} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <StepEditor
          content={inhalt}
          common={{
            id: 'projekt:' + id,
            title: t.schrittAufgabe,
            code: inhalt.start ?? contents[steps[index - 1].id].solution,
            solution: inhalt.solution,
            hints: inhalt.hints,
            task: <p className="text-xs text-slate-600 dark:text-slate-400">{startHinweis}</p>,
          }}
        />
      </section>
    </>
  )
}

/** The editor for the mode of the step - every mode gets only the props it knows. */
function StepEditor({ content, common }: { content: SchrittInhalt; common: Omit<Parameters<typeof TryIt>[0], 'mode'> }) {
  switch (content.mode) {
    case 'test':
      return <TryIt mode="test" {...common} files={content.files} variants={content.variants} />
    case 'react':
      return <TryIt mode="react" {...common} tests={content.tests} typed={content.typed} />
    case 'js':
      return <TryIt {...common} tests={content.tests} preview={content.preview} />
    case 'java':
      return <TryIt mode="java" {...common} tests={content.tests} setup={content.setup} />
    case 'spring':
      return <TryIt mode="spring" {...common} tests={content.tests} properties={content.properties} requests={content.requests} />
    case 'compose':
      return <TryIt mode="compose" {...common} tests={content.tests} />
    case 'http':
      return <TryIt mode="http" {...common} api={content.api} properties={content.properties} variants={content.variants} />
  }
}
