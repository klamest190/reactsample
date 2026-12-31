import { use, useState, type ReactNode } from 'react'
import { LevelBadge } from '../components/LevelBadge'
import { ProgressMark } from '../components/ProgressMark'
import { Button, Eingabe, KARTE, PAGE } from '../components/Ui'
import { useFortschritt } from '../context/ProgressContext'
import { alleKapitel, kurs } from '../course/course'
import { allExercises } from '../course/exercises'
import { LEVELS, type Stufe } from '../course/exercises/types'
import { useSprache, useTexte } from '../i18n/LanguageContext'

const chapterById = new Map(alleKapitel.map((k) => [k.id, k]))
const chapterIds = alleKapitel.map((k) => k.id)

type Status = 'all' | 'open' | 'solved'

/**
 * All extra exercises in one list, with filters for level, course and status. A row leads to the
 * exercise in its chapter, already opened (#/js-arrays/uebung-…) - the explanation stands above it.
 */
export function ExercisesPage() {
  const list = use(allExercises(chapterIds))
  const { sprache } = useSprache()
  const t = useTexte()
  const { uebungen: solvedIds } = useFortschritt()
  const [text, setText] = useState('')
  const [level, setLevel] = useState<Stufe | 'all'>('all')
  const [course, setCourse] = useState('all')
  const [status, setStatus] = useState<Status>('all')

  const isSolved = (id: string) => solvedIds.includes('uebung-' + id)
  const query = text.trim().toLowerCase()
  const visible = list.filter(({ exercise, chapterId }) => {
    const chapter = chapterById.get(chapterId)!
    return (
      (level === 'all' || exercise.stufe === level) &&
      (course === 'all' || chapter.teil.id === course) &&
      (status === 'all' || isSolved(exercise.id) === (status === 'solved')) &&
      (!query || `${exercise.titel[sprache]} ${chapter.titel[sprache]}`.toLowerCase().includes(query))
    )
  })
  const courses = kurs.filter((part) => list.some((e) => chapterById.get(e.chapterId)!.teil === part))
  const reset = () => {
    setText('')
    setLevel('all')
    setCourse('all')
    setStatus('all')
  }

  return (
    <div className={`${PAGE} space-y-6 py-10`}>
      <header className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.uebungenTitel}</h1>
          <p className="text-sm text-slate-600 tabular-nums dark:text-slate-400">
            {t.uebungenGeloest(list.filter((e) => isSolved(e.exercise.id)).length, list.length)}
          </p>
        </div>
        <p className="max-w-3xl text-slate-600 dark:text-slate-400">{t.uebungenSeite}</p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,1fr)_12rem_14rem_10rem]">
        <Eingabe
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.uebungenFilter}
          aria-label={t.uebungenFilter}
          className="col-span-2 min-h-11 bg-white lg:col-span-1 dark:bg-slate-900"
        />
        <Filter label={t.filterStufe} value={level} onChange={(v) => setLevel(v as Stufe | 'all')}>
          <option value="all">{t.alleStufen}</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {t.stufen[l]}
            </option>
          ))}
        </Filter>
        <Filter label={t.filterKurs} value={course} onChange={setCourse}>
          <option value="all">{t.alleKurse}</option>
          {courses.map((part) => (
            <option key={part.id} value={part.id}>
              {part.kurztitel[sprache]}
            </option>
          ))}
        </Filter>
        <Filter label={t.filterStand} value={status} onChange={(v) => setStatus(v as Status)}>
          <option value="all">{t.alleStaende}</option>
          <option value="open">{t.standOffen}</option>
          <option value="solved">{t.standGeloest}</option>
        </Filter>
      </div>

      <p role="status" className="text-sm text-slate-600 dark:text-slate-400">
        {t.uebungenAnzahl(visible.length)}
      </p>

      {visible.length === 0 ? (
        <div className={`${KARTE} space-y-4 px-6 py-12 text-center`}>
          <p>{t.uebungenKeine}</p>
          <Button variante="sekundaer" onClick={reset}>
            {t.filterZuruecksetzen}
          </Button>
        </div>
      ) : (
        <ul className={`${KARTE} divide-y divide-slate-200 dark:divide-slate-800`}>
          {visible.map(({ exercise, chapterId }) => {
            const chapter = chapterById.get(chapterId)!
            const solved = isSolved(exercise.id)
            return (
              <li key={exercise.id}>
                <a
                  href={`#/${chapterId}/uebung-${exercise.id}`}
                  className="group flex items-center gap-4 px-4 py-3 transition first:rounded-t-xl hover:bg-slate-50 sm:px-5 dark:hover:bg-slate-800/60"
                >
                  <ProgressMark state={solved ? 'done' : 'open'} />
                  <span className="grid min-w-0 flex-1 gap-x-6 gap-y-0.5 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:items-center">
                    <span className="font-medium group-hover:text-brand-700 dark:group-hover:text-brand-300">
                      {exercise.titel[sprache]}
                      {solved && <span className="sr-only"> ({t.uebungGeloestKurz})</span>}
                    </span>
                    <span className="truncate text-sm text-slate-600 dark:text-slate-400">
                      {chapter.nummer} {chapter.titel[sprache]}
                    </span>
                  </span>
                  <span className="shrink-0 sm:w-36">
                    <LevelBadge level={exercise.stufe} compact />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

/** A native select with its name in front - the label also says what "All" means. */
function Filter({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  children: ReactNode
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 text-sm last:max-lg:col-span-2 dark:border-slate-700 dark:bg-slate-900"
    >
      {children}
    </select>
  )
}
