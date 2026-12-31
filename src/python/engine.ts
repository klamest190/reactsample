import type { PyodideInterface } from 'pyodide'
import type { TestResult } from '../learning/jsSandbox'
import type { TypeDiagnostic } from '../learning/typeCheck'
import anthropicStub from './anthropic_stub.py?raw'
import runner from './runner.py?raw'

/**
 * Part 13: real CPython (Pyodide, compiled to WebAssembly) - no own interpreter like for Java.
 *
 * No React and no DOM: the browser runs this in a worker (worker.ts), the content tests in Node.
 * The Python side lives in runner.py; both talk JSON, so no Python objects leak into JavaScript.
 *
 * NumPy (3 MB) is only loaded once a program mentions it. The `anthropic` package is a small
 * stand-in (anthropic_stub.py): there is no API key and no network in the course.
 */

export type PythonLine = { type: 'log' | 'warn' | 'error' | 'exception'; text: string }
export type PythonTest = { name: string; expression: string; expected?: unknown }
export type PythonRequest = { code: string; setup?: string; tests?: PythonTest[]; language: 'de' | 'en' }
export type PythonRun = {
  lines: PythonLine[]
  /** null without tests. */
  results: TestResult[] | null
  error: { text: string; line: number | null; short: string } | null
}

export type Python = {
  run: (request: PythonRequest) => Promise<PythonRun>
  /** Syntax errors, without running the program. */
  check: (code: string) => TypeDiagnostic[]
}

type Files = { pyodide: Promise<PyodideInterface>; numpyWheel: () => Promise<ArrayBuffer> }

const USES_NUMPY = /\bnumpy\b/

export async function createPython({ pyodide, numpyWheel }: Files): Promise<Python> {
  const py = await pyodide
  const asModule = (name: string, source: string) => {
    py.globals.set('_source', source)
    py.runPython(
      `import sys, types\n_m = types.ModuleType(${JSON.stringify(name)})\nsys.modules[_m.__name__] = _m\nexec(compile(_source, ${JSON.stringify(name + '.py')}, "exec"), _m.__dict__)`,
    )
  }
  asModule('course_runner', runner)
  asModule('anthropic', anthropicStub)
  // Where the real SDK looks for the key - the stand-in accepts any.
  py.runPython('import os; os.environ["ANTHROPIC_API_KEY"] = "course-key-not-real"')
  const { run, check } = py.pyimport('course_runner') as { run: (json: string) => string; check: (code: string) => string }

  // Not into the current directory (the default) - runner.py empties that before every run.
  const extractDir = py.runPython('import site; site.getsitepackages()[0]') as string
  let numpy: Promise<void> | null = null
  const loadNumpy = () => {
    numpy ??= numpyWheel().then((wheel) => py.unpackArchive(wheel, 'whl', { extractDir }))
    // A failed download may be tried again with the next run.
    numpy.catch(() => (numpy = null))
    return numpy
  }

  return {
    async run(request) {
      if (USES_NUMPY.test(request.code + (request.setup ?? ''))) await loadNumpy()
      return JSON.parse(run(JSON.stringify(request)))
    },
    check: (code) => JSON.parse(check(code)),
  }
}
