import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { loadPyodide } from 'pyodide'
import { createPython } from '../python/engine'

/** The Python runtime in Node, for the tests - the same Pyodide and NumPy as in the browser. */
export function pythonForTests() {
  const wheels = path.resolve(import.meta.dirname, '../python/wheels')
  return createPython({
    pyodide: loadPyodide({ indexURL: path.dirname(createRequire(import.meta.url).resolve('pyodide/package.json')) }),
    numpyWheel: async () => {
      const file = fs.readFileSync(path.join(wheels, fs.readdirSync(wheels)[0]))
      // A copy of its own - Pyodide does not accept Node's Buffer.
      return new Uint8Array(file).buffer
    },
  })
}
