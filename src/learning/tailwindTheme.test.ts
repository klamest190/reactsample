import { readFileSync } from 'node:fs'
import { __unstable__loadDesignSystem } from 'tailwindcss'
import { describe, expect, it } from 'vitest'

import { ownTheme } from './tailwindTheme'

describe('theme for Tailwind in the browser', () => {
  it('keeps nested blocks of the theme together', () => {
    const css =
      '@custom-variant dark (&:where(.dark));\n@custom-variant wide { @media (width > 1px) { @slot; } }\n' +
      '@theme {\n  --a: 1;\n  @keyframes x { from { top: 0; } }\n  --b: 2;\n}\nbody { color: red; }'
    const own = ownTheme(css)
    expect(own).toContain('--b: 2')
    expect(own).not.toContain('body')
    expect(own).not.toContain('wide')
    expect(own.split('{').length).toBe(own.split('}').length)
  })

  // The engine once failed on the @keyframes inside @theme - the editors silently lost their
  // Tailwind suggestions and preview styles. Files read directly: Vitest empties *.css?raw.
  it('gives the engine valid settings from the real index.css', async () => {
    const own = ownTheme(readFileSync('src/index.css', 'utf8'))
    const theme = readFileSync('node_modules/tailwindcss/theme.css', 'utf8')
    const system = await __unstable__loadDesignSystem(`${theme}\n${own}\n@tailwind utilities;`)
    const [brand, dark, wide] = system.candidatesToCss(['bg-brand-500', 'dark:bg-tools-500', 'wide:flex'])
    expect(brand).toContain('--color-brand-500')
    expect(dark).toContain('.dark')
    expect(wide).toBeNull()
  })
})
