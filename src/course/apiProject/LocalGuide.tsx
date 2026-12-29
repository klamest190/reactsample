import { useSprache, useTexte } from '../../i18n/LanguageContext'
import { CodeBlock } from '../../learning/CodeBlock'
import { Text } from '../../learning/Text'
import { localGuide } from './guideSteps'

/** "On your own computer": the way from the course editor to real Spring Boot, step by step. */
export function LocalGuide() {
  const { sprache } = useSprache()
  const t = useTexte()
  return (
    <section aria-labelledby="lokal-titel" className="space-y-6 border-t border-slate-200 pt-8 dark:border-slate-800">
      <div className="max-w-3xl space-y-2">
        <h2 id="lokal-titel" className="text-xl font-semibold">
          {t.lokalTitel}
        </h2>
        <p className="text-slate-600 dark:text-slate-400">{t.lokalText}</p>
      </div>
      <ol className="space-y-8">
        {localGuide.map((step, i) => (
          <li key={step.title.en} className="space-y-3 wide:grid wide:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] wide:gap-x-12 wide:space-y-0">
            <div className="max-w-3xl space-y-1.5">
              <h3 className="font-semibold">
                <span className="mr-2 text-slate-500 tabular-nums dark:text-slate-400">{i + 1}</span>
                {step.title[sprache]}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <Text text={step.text[sprache]} />
              </p>
            </div>
            {step.code && (
              <div className="min-w-0 space-y-3">
                {step.code.map((block) => (
                  <CodeBlock key={block.title} title={block.title} code={block.code} />
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
