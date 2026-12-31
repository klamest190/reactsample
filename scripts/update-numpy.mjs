/**
 * Downloads the NumPy build that belongs to the installed Pyodide into src/python/wheels/ -
 * run it after every update of the `pyodide` package: `node scripts/update-numpy.mjs`.
 *
 * NumPy for WebAssembly is not on npm. Name and checksum come from Pyodide's own lock file; a file
 * with another checksum is refused (src/python/wheels.test.ts checks the same on every test run).
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
const { version } = require('pyodide/package.json')
const { file_name: name, sha256 } = require('pyodide/pyodide-lock.json').packages.numpy
const folder = path.resolve(import.meta.dirname, '../src/python/wheels')

const response = await fetch(`https://cdn.jsdelivr.net/pyodide/v${version}/full/${name}`)
if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`)
const wheel = Buffer.from(await response.arrayBuffer())
const actual = crypto.createHash('sha256').update(wheel).digest('hex')
if (actual !== sha256) throw new Error(`${name}: checksum ${actual} instead of ${sha256}`)

for (const old of fs.readdirSync(folder)) if (old.endsWith('.whl')) fs.rmSync(path.join(folder, old))
fs.writeFileSync(path.join(folder, name), wheel)
console.log(`${name} for Pyodide ${version} (${Math.round(wheel.length / 1000)} kB)`)
