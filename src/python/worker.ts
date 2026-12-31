import { loadPyodide, version } from 'pyodide'
import { createPython, type PythonRequest, type PythonRun } from './engine'
import type { TypeDiagnostic } from '../learning/typeCheck'

/**
 * Python in a web worker: it starts once, with the first Python editor, and serves every editor of
 * the page. An endless loop cannot freeze the page - client.ts terminates the worker after a timeout.
 *
 * The files come from this site (scripts/vite-python.ts), not from a CDN.
 */

export type Request = { id: number; run?: PythonRequest; check?: string }
export type Response =
  | { id: number; type: 'ready' }
  | { id: number; type: 'started' }
  | { id: number; type: 'done'; run: PythonRun }
  | { id: number; type: 'checked'; diagnostics: TypeDiagnostic[] }
  | { id: number; type: 'failed'; message: string }

const base = new URL(`${import.meta.env.BASE_URL}python-${version}/`, self.location.origin).href

const python = createPython({
  pyodide: loadPyodide({ indexURL: base }),
  numpyWheel: async () => {
    const response = await fetch(base + 'numpy.whl')
    if (!response.ok) throw new Error(`numpy.whl: ${response.status}`)
    return response.arrayBuffer()
  },
})
python.then(
  () => post({ id: 0, type: 'ready' }),
  (e) => post({ id: 0, type: 'failed', message: String(e) }),
)

// One program after the other - they share one interpreter.
let queue: Promise<void> = Promise.resolve()

self.onmessage = (e: MessageEvent<Request>) => {
  const { id, run, check } = e.data
  queue = queue.then(async () => {
    try {
      const py = await python
      if (check !== undefined) post({ id, type: 'checked', diagnostics: py.check(check) })
      if (run) {
        post({ id, type: 'started' })
        post({ id, type: 'done', run: await py.run(run) })
      }
    } catch (error) {
      post({ id, type: 'failed', message: error instanceof Error ? error.message : String(error) })
    }
  })
}

function post(message: Response) {
  self.postMessage(message)
}
