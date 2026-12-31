/**
 * The files of the Python runtime fit together: NumPy is a compiled package and only works with the
 * Pyodide version it was built for. After an update of `pyodide`: `node scripts/update-numpy.mjs`.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { expect, it } from 'vitest'

const require = createRequire(import.meta.url)
const { file_name: name, sha256 } = (require('pyodide/pyodide-lock.json') as { packages: Record<string, { file_name: string; sha256: string }> }).packages.numpy
const folder = path.join(import.meta.dirname, 'wheels')

it('has exactly the NumPy build that belongs to the installed Pyodide', () => {
  expect(fs.readdirSync(folder)).toEqual([name])
  const wheel = fs.readFileSync(path.join(folder, name))
  expect(crypto.createHash('sha256').update(wheel).digest('hex')).toBe(sha256)
})
