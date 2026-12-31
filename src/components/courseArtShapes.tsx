import type { ReactNode } from 'react'

/**
 * The picture of each course. All of them come from one kit: flat shapes on an 8px grid, four
 * tones of the accent colour, no outlines, no gradients. Each one shows the idea of its course -
 * JavaScript turns one list into another, TypeScript only lets the matching shape in, Docker
 * stacks containers - so a course is recognised by its picture and not by a logo.
 *
 * Whole class strings for the Tailwind scanner. The tones swap in the dark scheme.
 */
const deep = 'fill-brand-900 dark:fill-brand-200'
const main = 'fill-brand-600 dark:fill-brand-500'
const soft = 'fill-brand-300 dark:fill-brand-700'
const paper = 'fill-white dark:fill-brand-900'
const lineDeep = 'fill-none stroke-brand-900 dark:stroke-brand-200'
const lineMain = 'fill-none stroke-brand-600 dark:stroke-brand-500'
const lineSoft = 'fill-none stroke-brand-300 dark:stroke-brand-700'
const lineOnMain = 'fill-none stroke-white'

/** One freight container with its ribs. */
const container = (x: number, y: number, tone: string) => (
  <g key={`${x}-${y}`}>
    <rect x={x} y={y} width="36" height="22" rx="2" className={tone} />
    <path d={`M${x + 9} ${y + 5}v12M${x + 18} ${y + 5}v12M${x + 27} ${y + 5}v12`} strokeWidth="2.5" className={tone === paper ? 'stroke-brand-300 dark:stroke-brand-600' : 'stroke-white/60 dark:stroke-brand-950/50'} />
  </g>
)

/** One line of the todo list. */
const task = (y: number, done: boolean, width: number) => (
  <g key={y}>
    <rect x="28" y={y} width="104" height="24" rx="4" className={paper} />
    <rect x="34" y={y + 5} width="14" height="14" rx="3" className={done ? main : soft} />
    {done && <path d={`m37.5 ${y + 12} 2.5 3 4.5-6`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={lineOnMain} />}
    <rect x="56" y={y + 9} width={width} height="6" rx="3" className={done ? soft : deep} />
  </g>
)

const inputs = [32, 60, 88]
const hidden = [22, 47, 72, 97]
const outputs = [44, 76]

export const ART: Record<string, ReactNode> = {
  // A list goes in, a new list comes out.
  javascript: (
    <>
      <path d="M40 48v20M80 48v20M120 48v20" strokeWidth="4" className={lineSoft} />
      <rect x="26" y="20" width="28" height="28" rx="3" className={main} />
      <rect x="66" y="20" width="28" height="28" rx="3" className={main} />
      <rect x="106" y="20" width="28" height="28" rx="3" className={main} />
      <circle cx="40" cy="84" r="15" className={deep} />
      <circle cx="80" cy="84" r="15" className={deep} />
      <circle cx="120" cy="84" r="15" className={paper} />
    </>
  ),
  // Only the matching shape fits.
  typescript: (
    <>
      <path d="M20 64h20a16 16 0 0 0 32 0h16v18h30V64h22v36a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4z" className={main} />
      <circle cx="56" cy="36" r="14" className={deep} />
      <rect x="90" y="22" width="26" height="26" rx="2" className={paper} />
    </>
  ),
  // A tree of components, data flows down one branch.
  react: (
    <>
      <path d="M80 34v18M44 70V52h72v18M116 84v10" strokeWidth="4" className={lineSoft} />
      <rect x="58" y="14" width="44" height="24" rx="4" className={deep} />
      <rect x="22" y="58" width="44" height="24" rx="4" className={paper} />
      <rect x="94" y="58" width="44" height="24" rx="4" className={main} />
      <circle cx="104" cy="99" r="9" className={main} />
      <circle cx="128" cy="99" r="9" className={paper} />
    </>
  ),
  // The hook holds on to a value.
  hooks: (
    <>
      <path d="M104 34v38a26 26 0 0 1-52 0v-8" strokeWidth="13" strokeLinecap="round" className={lineMain} />
      <circle cx="104" cy="24" r="11" strokeWidth="7" className={lineDeep} />
      <circle cx="78" cy="58" r="15" className={paper} />
    </>
  ),
  // A form in a browser window.
  praxis: (
    <>
      <rect x="24" y="16" width="112" height="88" rx="6" className={paper} />
      <path d="M24 34V22a6 6 0 0 1 6-6h100a6 6 0 0 1 6 6v12z" className={deep} />
      <rect x="36" y="44" width="56" height="10" rx="3" className={soft} />
      <rect x="36" y="62" width="88" height="10" rx="3" className={soft} />
      <rect x="84" y="80" width="40" height="14" rx="4" className={main} />
    </>
  ),
  projekt: (
    <>
      {task(16, true, 56)}
      {task(48, true, 40)}
      {task(80, false, 64)}
    </>
  ),
  java: (
    <>
      <path d="M64 34c-6-6 6-10 0-18M84 34c-6-6 6-10 0-18" strokeWidth="6" strokeLinecap="round" className={lineSoft} />
      <path d="M108 54h4a13 13 0 0 1 0 26h-6" strokeWidth="8" className={lineMain} />
      <path d="M40 44h68v28a22 22 0 0 1-22 22H62a22 22 0 0 1-22-22z" className={main} />
      <rect x="28" y="98" width="92" height="8" rx="4" className={deep} />
    </>
  ),
  backend: (
    <>
      {container(62, 14, paper)}
      {container(42, 40, main)}
      {container(82, 40, soft)}
      {container(22, 66, soft)}
      {container(62, 66, deep)}
      {container(102, 66, main)}
      <rect x="14" y="92" width="132" height="12" rx="4" className={deep} />
    </>
  ),
  // Three layers of a database, one is being read.
  sql: (
    <>
      <path d="M42 78v14c0 8 17 14 38 14s38-6 38-14V78z" className={deep} />
      <ellipse cx="80" cy="78" rx="38" ry="13" className={soft} />
      <path d="M50 52v14c0 8 17 14 38 14s38-6 38-14V52z" className={main} />
      <ellipse cx="88" cy="52" rx="38" ry="13" className={paper} />
      <path d="M42 26v14c0 8 17 14 38 14s38-6 38-14V26z" className={deep} />
      <ellipse cx="80" cy="26" rx="38" ry="13" className={soft} />
    </>
  ),
  // Request and answer between two sides.
  'api-projekt': (
    <>
      <rect x="18" y="24" width="38" height="72" rx="5" className={paper} />
      <rect x="104" y="24" width="38" height="72" rx="5" className={main} />
      <path d="M62 46h28M82 37l9 9-9 9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className={lineDeep} />
      <path d="M98 76H70M78 67l-9 9 9 9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className={lineSoft} />
    </>
  ),
  claude: (
    <>
      <rect x="20" y="18" width="120" height="84" rx="7" className={deep} />
      <path d="m36 38 13 12-13 12" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="fill-none stroke-white dark:stroke-brand-900" />
      <rect x="62" y="46" width="42" height="8" rx="4" className={soft} />
      <rect x="110" y="40" width="10" height="20" rx="1" className={main} />
      <rect x="36" y="76" width="60" height="8" rx="4" className={main} />
    </>
  ),
  // A module on its way into its slot.
  'claude-advanced': (
    <>
      <rect x="26" y="20" width="36" height="36" rx="4" className={deep} />
      <rect x="26" y="64" width="36" height="36" rx="4" className={main} />
      <rect x="70" y="64" width="36" height="36" rx="4" className={paper} />
      <path d="M70 24a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H74a4 4 0 0 1-4-4z" strokeWidth="3" strokeDasharray="6 5" className={lineSoft} />
      <rect x="98" y="8" width="36" height="36" rx="4" className={main} />
    </>
  ),
  // A small neural network.
  python: (
    <>
      <path
        d={[
          ...inputs.flatMap((a) => hidden.map((b) => `M32 ${a}L80 ${b}`)),
          ...hidden.flatMap((a) => outputs.map((b) => `M80 ${a}L128 ${b}`)),
        ].join('')}
        strokeWidth="1.75"
        className={lineSoft}
      />
      <path d="M32 60 80 47l48-3" strokeWidth="4" className={lineMain} />
      {inputs.map((y) => <circle key={y} cx="32" cy={y} r="10" className={y === 60 ? main : paper} />)}
      {hidden.map((y) => <circle key={y} cx="80" cy={y} r="9" className={y === 47 ? main : deep} />)}
      {outputs.map((y) => <circle key={y} cx="128" cy={y} r="12" className={y === 44 ? main : paper} />)}
    </>
  ),
}
