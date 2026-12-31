import { useState } from 'react'
import { useTexte } from '../i18n/LanguageContext'
import { HighlightedCode, type HighlightMode } from './highlight'
import { highlightForTitle } from './modes'
import { focusableWhenScrolling } from '../components/scrollFocus'

/**
 * Static, highlighted code example with a copy button. `dark`: code is navy in both colour schemes,
 * so the dark: variants inside always apply.
 */
export function CodeBlock({ code, title, language }: { code: string; title?: string; language?: HighlightMode }) {
  // Ohne Angabe entscheidet der Titel: Dockerfile, compose.yaml, Terminal, SQL … (siehe modi.ts).
  const mode = language ?? highlightForTitle(title)
  const t = useTexte()
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const copyButton = (
    <button
      onClick={copy}
      className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 font-sans text-xs text-slate-300 transition hover:text-white pointer-coarse:min-h-9 pointer-coarse:px-3"
    >
      {copied ? t.kopiert : t.kopieren}
    </button>
  )

  return (
    <figure className="dark overflow-hidden rounded-xl border border-slate-800 bg-slate-900 text-slate-100 scheme-dark">
      {title && (
        <figcaption className="flex items-center justify-between gap-3 border-b border-slate-800 py-1.5 pr-2 pl-4 font-mono text-xs text-slate-400">
          {title}
          {copyButton}
        </figcaption>
      )}
      {/* Without a title the button stands next to the code, never on top of a long line. */}
      <div className="flex items-start">
        <pre ref={focusableWhenScrolling} className="min-w-0 flex-1 overflow-x-auto p-4 font-mono text-code leading-5">
          <code>
            <HighlightedCode code={code} language={mode} />
          </code>
        </pre>
        {!title && <div className="p-2.5">{copyButton}</div>}
      </div>
    </figure>
  )
}
