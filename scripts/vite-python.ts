import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import type { Plugin } from 'vite'

/**
 * Serves the files Python needs in the browser (part 13, src/python/worker.ts) from this site
 * instead of a CDN: the interpreter from node_modules/pyodide and the NumPy build for it from
 * src/python/wheels/.
 *
 * Pyodide looks for its files by name in one folder, so they keep their names and the folder
 * carries the version. In the dev server a middleware reads them from disk, the build copies them.
 */
const require = createRequire(import.meta.url)
const pyodideDir = path.dirname(require.resolve('pyodide/package.json'))
const { version } = require('pyodide/package.json') as { version: string }
const wheelDir = path.resolve(import.meta.dirname, '../src/python/wheels')

const TYPES: Record<string, string> = { '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json' }

export function pythonRuntime(): Plugin {
  const folder = `python-${version}/`
  const wheel = fs.readdirSync(wheelDir).find((name) => name.startsWith('numpy-') && name.endsWith('.whl'))
  if (!wheel) throw new Error('src/python/wheels/ has no NumPy - run `node scripts/update-numpy.mjs`')
  const files = new Map([
    ...['pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'].map((name) => [name, path.join(pyodideDir, name)] as const),
    ['numpy.whl', path.join(wheelDir, wheel)] as const,
  ])

  return {
    name: 'python-runtime',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const [url] = (request.url ?? '').split('?')
        const start = url.indexOf('/' + folder)
        const file = start < 0 ? undefined : files.get(url.slice(start + 1 + folder.length))
        if (!file) return next()
        response.setHeader('Content-Type', TYPES[path.extname(file)] ?? 'application/octet-stream')
        fs.createReadStream(file).pipe(response)
      })
    },
    generateBundle() {
      for (const [name, file] of files) this.emitFile({ type: 'asset', fileName: folder + name, source: fs.readFileSync(file) })
    },
  }
}
