/**
 * Reads the settings for the Tailwind engine in the browser out of index.css: the dark variant
 * and the @theme block. The page's own layout variants (wide:) stay out - learners' code should
 * not depend on them.
 */
export function ownTheme(css: string): string {
  const dark = css.match(/@custom-variant dark [^;{]+;/g) ?? []
  return [...dark, ...blocks(css, '@theme')].join('\n')
}

/** All blocks of an at-rule up to their own closing brace - @theme may contain nested @keyframes. */
function blocks(css: string, atRule: string): string[] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const found: string[] = []
  for (let start = text.indexOf(atRule + ' {'); start >= 0; start = text.indexOf(atRule + ' {', start + 1)) {
    let depth = 0
    for (let i = text.indexOf('{', start); i < text.length; i++) {
      if (text[i] === '{') depth++
      if (text[i] === '}' && --depth === 0) {
        found.push(text.slice(start, i + 1))
        break
      }
    }
  }
  return found
}
