import { useTexte } from '../i18n/LanguageContext'
import { SNIPPETS } from '../course/snippets'
import { HighlightedCode } from '../learning/highlight'
import { focusableWhenScrolling } from './scrollFocus'

/**
 * A look into the editor of a course: a few lines of its code and what they print. Stands on the
 * navy band of the start page and the course pages. `dark`: navy in both colour schemes.
 */
export function CodeWindow({ course, className = '' }: { course: string; className?: string }) {
  const t = useTexte()
  const snippet = SNIPPETS[course]
  if (!snippet) return null
  return (
    <figure className={`dark overflow-hidden rounded-xl border border-slate-700 bg-slate-950 font-mono text-code leading-6 text-slate-100 ${className}`}>
      <figcaption className="border-b border-slate-800 px-4 py-2 text-xs text-slate-400">{snippet.file}</figcaption>
      <div ref={focusableWhenScrolling} className="flex overflow-x-auto py-3">
        <span aria-hidden className="shrink-0 px-4 text-right whitespace-pre text-slate-400 select-none">
          {snippet.code
            .split('\n')
            .map((_, i) => i + 1)
            .join('\n')}
        </span>
        <pre className="pr-4">
          <code>
            <HighlightedCode code={snippet.code} language={snippet.highlight ?? 'code'} />
          </code>
        </pre>
      </div>
      <div className="border-t border-slate-800 bg-slate-900 px-4 py-3">
        <p className="mb-1 font-sans text-xs text-slate-400">{t.ausgabe}</p>
        <pre className="whitespace-pre-wrap">{snippet.output}</pre>
      </div>
    </figure>
  )
}
