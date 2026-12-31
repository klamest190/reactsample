import type { TypeDiagnostic } from '../learning/typeCheck'
import type { PythonRequest, PythonRun } from './engine'
import type { Request, Response } from './worker'

/**
 * The browser side of the Python runtime: one worker for the whole page, one program at a time
 * (built like src/sql/client.ts).
 *
 * The timeout starts when the worker actually begins a program - downloading and starting Python
 * does not count. A program that runs longer is stopped the hard way: the worker is terminated,
 * the next run starts a new one.
 */

export const TIMEOUT_S = 15

export class PythonTimeout extends Error {
  constructor() {
    super(`timeout after ${TIMEOUT_S} s`)
  }
}

type Answer = { run?: PythonRun; diagnostics?: TypeDiagnostic[] }
type Job = { request: Request; resolve: (answer: Answer) => void; reject: (e: Error) => void; started?: boolean; timer?: number }

let worker: Worker | null = null
let ready = false
let nextId = 1
const waiting = new Map<number, Job>()
const readyListeners = new Set<() => void>()

/** Is Python already running? (Before the first start the editors show "starting …".) */
export function pythonReady() {
  return ready
}

/** Called when Python starts or stops - for the loading state of the editors. */
export function onPythonReady(listener: () => void) {
  readyListeners.add(listener)
  return () => {
    readyListeners.delete(listener)
  }
}

/** Starts Python in the background, so the first ▶ does not have to wait for it. */
export function startPython() {
  getWorker()
}

function setReady(value: boolean) {
  ready = value
  readyListeners.forEach((l) => l())
}

function getWorker() {
  if (worker) return worker
  const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
  w.onmessage = (e: MessageEvent<Response>) => {
    const message = e.data
    if (message.type === 'ready') return setReady(true)
    if (message.id === 0 && message.type === 'failed') return stop(new Error('Python could not start: ' + message.message))
    const job = waiting.get(message.id)
    if (!job) return
    if (message.type === 'started') {
      job.started = true
      job.timer = window.setTimeout(() => stop(new PythonTimeout()), TIMEOUT_S * 1000)
      return
    }
    clearTimeout(job.timer)
    waiting.delete(message.id)
    if (message.type === 'done') job.resolve({ run: message.run })
    else if (message.type === 'checked') job.resolve({ diagnostics: message.diagnostics })
    else job.reject(new Error(message.message))
  }
  w.onerror = (e) => stop(new Error(e.message || 'Python worker crashed'))
  worker = w
  return w
}

/**
 * Ends the worker. The program that was running fails; the ones only queued (other editors) are
 * sent to a new worker. Without a running program (the start failed) every job fails.
 */
function stop(error: Error) {
  worker?.terminate()
  worker = null
  setReady(false)
  const jobs = [...waiting.values()]
  const retry = jobs.some((job) => job.started) ? jobs.filter((job) => !job.started) : []
  for (const job of jobs) {
    clearTimeout(job.timer)
    if (!retry.includes(job)) {
      waiting.delete(job.request.id)
      job.reject(error)
    }
  }
  for (const job of retry) getWorker().postMessage(job.request)
}

function send(request: Omit<Request, 'id'>): Promise<Answer> {
  const id = nextId++
  return new Promise((resolve, reject) => {
    waiting.set(id, { request: { id, ...request }, resolve, reject })
    getWorker().postMessage({ id, ...request })
  })
}

export async function runPython(request: PythonRequest): Promise<PythonRun> {
  return (await send({ run: request })).run!
}

/** Syntax check while typing - never the reason why Python starts or an editor shows an error. */
export async function checkPython(code: string): Promise<TypeDiagnostic[]> {
  if (!ready) return []
  return send({ check: code }).then((a) => a.diagnostics ?? [], () => [])
}
