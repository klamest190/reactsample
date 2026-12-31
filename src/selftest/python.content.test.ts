/**
 * Part 13 (Python) without a browser - with the same Pyodide as the browser:
 *   1. the runtime around it: output, tracebacks, tests, a clean start for every run
 *   2. the stand-in for the `anthropic` package behaves like the documented API
 *   3. every example and exercise of the chapters in src/course/python/, the extra exercises and the playground
 * The same checks run in the browser in `npm run e2e:content`.
 */
import { beforeAll, describe, expect, it } from 'vitest'

import { exercises } from '../course/exercises/python'
import { pythonPlayground } from '../course/playground/python'
import type { CodeExample } from '../learning/jsSandbox'
import { pythonExampleCheck } from '../python/contents'
import type { Python, PythonRequest } from '../python/engine'
import { pythonForTests } from '../test/python'
import { tryItUsages } from './tryItUsages'

const chapterSources = import.meta.glob<string>(['../course/python/*.tsx', '!../course/python/*.en.tsx'], { query: '?raw', import: 'default', eager: true })
const codeModules = import.meta.glob<{ examples?: Record<string, CodeExample> }>('../course/python/*.code.ts', { eager: true })

let python: Python
const run = (request: PythonRequest) => python.run(request)
const program = (code: string, extra: Partial<PythonRequest> = {}) => run({ code, language: 'en', ...extra })
const output = async (code: string) => (await program(code)).lines.map((l) => l.text)

beforeAll(async () => {
  python = await pythonForTests()
})

describe('runtime', () => {
  it('keeps the order of print and stderr and joins print(end="")', async () => {
    const r = await program('import sys\nprint("a", end="")\nprint("b")\nprint("oops", file=sys.stderr)\nprint()\nprint("c\\nd")')
    expect(r.lines).toEqual([
      { type: 'log', text: 'ab' },
      { type: 'error', text: 'oops' },
      { type: 'log', text: '' },
      { type: 'log', text: 'c' },
      { type: 'log', text: 'd' },
    ])
  })

  it('shows the original traceback, starting in main.py', async () => {
    const r = await program('def f(x):\n    return 1 / x\n\nf(0)')
    expect(r.error).toMatchObject({ line: 2, short: 'ZeroDivisionError: division by zero' })
    expect(r.error!.text).toContain('File "main.py", line 4')
    expect(r.error!.text).toContain('return 1 / x')
    expect(r.error!.text).not.toContain('course_runner')
  })

  it('reports syntax errors while typing, without running the program', () => {
    expect(python.check('print("ok")')).toEqual([])
    expect(python.check('x = 1\nif x\n    pass')[0]).toMatchObject({ line: 2, text: "SyntaxError: expected ':'" })
  })

  it('starts every run with fresh names, files and modules', async () => {
    await program('secret = 1\nopen("notes.txt", "w").write("x")\nopen("helper.py", "w").write("value = 1")\nimport helper')
    expect(await output('import os\nprint(os.listdir())\nprint("secret" in globals())')).toEqual(['[]', 'False'])
    expect(await output('open("helper.py", "w").write("value = 2")\nimport helper\nprint(helper.value)')).toEqual(['2'])
  })

  it('compares test values like Python does', async () => {
    const tests = [
      { name: 'tuple and list', expression: '(1, 2)', expected: [1, 2] },
      { name: 'floats with tolerance', expression: '0.1 + 0.2', expected: 0.3 },
      { name: 'numpy', expression: 'a * 2', expected: [2, 4] },
      { name: 'output', expression: '"hi" in output' },
      { name: 'True is not 1', expression: '1', expected: true },
      { name: 'crash', expression: 'nope' },
    ]
    const r = await program('import numpy as np\na = np.array([1, 2])\nprint("hi")', { tests })
    expect(r.results!.map((t) => t.ok)).toEqual([true, true, true, true, false, false])
    expect(r.results![4].message).toBe('expected True, received 1')
    expect(r.results![5].message).toContain('NameError')
  })

  it('fails every test when the program crashes, and explains input()', async () => {
    const r = await program('name = input("?")', { tests: [{ name: 'x', expression: 'True' }] })
    expect(r.results).toEqual([{ name: 'x', ok: false, message: expect.stringContaining('no terminal') }])
  })

  it('cuts off endless output and accepts dataclasses and sys.exit', async () => {
    const r = await program('for i in range(5000):\n    print(i)')
    expect(r.lines).toHaveLength(1001)
    expect(await output('from dataclasses import dataclass\n@dataclass\nclass P:\n    x: int\nprint(P(1))\nraise SystemExit')).toEqual(['P(x=1)'])
  })
})

describe('anthropic stand-in', () => {
  const setup = 'import anthropic\nclient = anthropic.Anthropic()\ndef ask(messages, **k):\n    return client.messages.create(**{"model": "claude-opus-5-6", "max_tokens": 200, "messages": messages, **k})\nuser = lambda text: {"role": "user", "content": text}\ntext = lambda r: next(b.text for b in r.content if b.type == "text")\n'
  const answer = async (code: string) => {
    const r = await program(code, { setup })
    expect(r.error?.text).toBeUndefined()
    return r.lines.map((l) => l.text)
  }

  it('puts a thinking block first and forgets everything between requests', async () => {
    expect(await answer('r = ask([user("My name is Ada.")])\nprint([b.type for b in r.content], r.stop_reason)\nprint(text(ask([user("What is my name?")])))')).toEqual([
      "['thinking', 'text'] end_turn",
      'You have not told me your name in this conversation.',
    ])
  })

  it('stops at max_tokens', async () => {
    expect(await answer('print(ask([user("What is Python?")], max_tokens=3).stop_reason)')).toEqual(['max_tokens'])
  })

  it('rejects what the API rejects', async () => {
    const code = `
def error(**k):
    try:
        ask(**{"messages": [user("Hi")], **k})
    except anthropic.APIStatusError as e:
        return type(e).__name__, e.status_code
print(error(model="claude-9"), error(temperature=0.5), error(messages=[]), error(messages=[user("a"), {"role": "assistant", "content": "b"}]))`
    expect(await answer(code)).toEqual(["('NotFoundError', 404) ('BadRequestError', 400) ('BadRequestError', 400) ('BadRequestError', 400)"])
  })

  it('answers from the context, or says that it is not there', async () => {
    const context = '<context>\\nThe office opens at 8 am.\\nParking is free for guests.\\n</context>\\n'
    expect(await answer(`print(text(ask([user("${context}When does the office open?")])))\nprint(text(ask([user("${context}Who is the boss?")])))`)).toEqual([
      'The office opens at 8 am.',
      "I can't find that in the context.",
    ])
  })

  it('follows a JSON schema and calls tools in a loop', async () => {
    const code = `
import json
schema = {"type": "object", "properties": {"name": {"type": "string"}, "email": {"type": "string"}, "mood": {"type": "string", "enum": ["positive", "negative"]}}}
r = ask([user("I am Ada Lovelace (ada@example.com) and I love it")], output_config={"format": {"type": "json_schema", "schema": schema}})
print(json.loads(text(r)))
tools = [{"name": "get_weather", "description": "Current weather for a city", "input_schema": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}]
messages = [user("What is the weather in Berlin?")]
r = ask(messages, tools=tools)
call = r.content[-1]
print(r.stop_reason, call.name, call.input)
messages += [{"role": "assistant", "content": r.content}, {"role": "user", "content": [{"type": "tool_result", "tool_use_id": call.id, "content": "18 degrees"}]}]
r = ask(messages, tools=tools)
print(r.stop_reason, text(r))`
    expect(await answer(code)).toEqual([
      "{'name': 'Ada Lovelace', 'email': 'ada@example.com', 'mood': 'positive'}",
      "tool_use get_weather {'city': 'Berlin'}",
      'end_turn Here is what I found: 18 degrees.',
    ])
  })
})

describe('chapter contents', () => {
  const usages = tryItUsages(Object.values(chapterSources))
  const examples = Object.entries(codeModules).flatMap(([path, module]) =>
    Object.entries(module.examples ?? {}).map(([id, example]) => ({ id, example, file: path.split('/').pop()! })),
  )
  it('finds the chapters', () => expect(examples.length).toBeGreaterThan(0))
  it.each(examples)('$id ($file)', async ({ id, example }) => {
    expect(usages.get(id)?.mode, `${id} is not used in any chapter`).toBe('python')
    const r = await pythonExampleCheck(id, example, run)
    expect(r.ok, r.message).toBe(true)
  })
})

describe('extra exercises', () => {
  const all = Object.values(exercises).flat()
  it.each(all)('$id', async (u) => {
    if (u.stufe === 'vorhersage') {
      const r = await program(u.code)
      expect(r.error?.text).toBeUndefined()
      // Answers that are the same in both languages are the output of the program.
      if (Array.isArray(u.antworten)) expect(r.lines.map((l) => l.text).join('\n')).toBe(u.antworten[u.richtig])
      return
    }
    const r = await pythonExampleCheck(u.id, u, run)
    expect(r.ok, r.message).toBe(true)
  })
})

describe('playground', () => {
  const p = pythonPlayground
  const blocks = p.gruppen.flatMap((g) => g.bausteine)
  const join = (code: string, b: (typeof blocks)[number]) => {
    const missing = (b.importe ?? []).filter((line) => !code.includes(line))
    return [...missing, code, b.code.replace('$0', '')].join('\n')
  }

  it.each(p.vorlagen.map((v, i) => ({ ...v, nr: i + 1, name: v.titel.en })))('template $nr: $name', async (v) => {
    expect((await program(v.code)).error?.text).toBeUndefined()
  })
  it.each(blocks.map((b) => ({ ...b, name: b.titel.en })))('block: $name', async (b) => {
    expect((await program(join(p.vorlagen[0].code, b))).error?.text).toBeUndefined()
  })
  it('runs all blocks together', async () => {
    expect((await program(blocks.reduce(join, p.vorlagen[0].code))).error?.text).toBeUndefined()
  })
})
