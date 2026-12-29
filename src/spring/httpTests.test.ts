import { describe, expect, it } from 'vitest'

import { checkHttpExercise, detectsBugs, runHttpTests } from './httpTests'

const api = (answer: string) => `
@SpringBootApplication
public class App { public static void main(String[] args) { SpringApplication.run(App.class, args); } }
@RestController
class Counter {
  private int count = 0;
  @PostMapping("/count") int up() { count++; return ${answer}; }
}`
const correct = api('count')
const stuck = api('1')

describe('runHttpTests', () => {
  it('runs all requests against one application and compares the answers', () => {
    const report = runHttpTests('POST /count\nPOST /count\n→ 200 2\n', correct)
    expect(report.passed).toBe(true)
    expect(report.steps.map((s) => s.ok)).toEqual([null, true])
  })

  it('names the line and the difference of a wrong expectation', () => {
    const report = runHttpTests('# first\nPOST /count\n→ 200 5\n', correct, { language: 'en' })
    expect(report.passed).toBe(false)
    expect(report.steps[0]).toMatchObject({ line: 2, status: 200, ok: false, message: '$: expected 5, got 1' })
  })

  it('does not pass without an expectation', () => {
    expect(runHttpTests('POST /count\n', correct).passed).toBe(false)
  })

  it('reports an application that does not start', () => {
    expect(runHttpTests('POST /count\n→ 200\n', 'class Broken {').error).toContain('error')
  })
})

describe('faulty versions', () => {
  it('are only noticed by a test that covers the bug', () => {
    expect(detectsBugs('POST /count\n→ 200 1\n', [{ code: stuck }])).toEqual([false])
    expect(detectsBugs('POST /count\nPOST /count\n→ 200 2\n', [{ code: stuck }])).toEqual([true])
  })

  it('checkHttpExercise wants a solution that finds every bug and a start code that does not', () => {
    const exercise = { api: correct, variants: [{ name: { de: 'zählt nicht' }, code: stuck }] }
    const weak = 'POST /count\n→ 200 1\n'
    const strong = weak + 'POST /count\n→ 200 2\n'
    expect(checkHttpExercise({ ...exercise, code: weak, solution: strong })).toBeNull()
    expect(checkHttpExercise({ ...exercise, code: weak, solution: weak })).toContain('zählt nicht')
    expect(checkHttpExercise({ ...exercise, code: strong, solution: strong })).toContain('start code')
  })
})
