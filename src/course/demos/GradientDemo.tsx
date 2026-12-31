import { useId, useState } from 'react'
import { Button, Demo, Wert } from '../../components/Ui'
import { useSprache } from '../../i18n/LanguageContext'

/** Live demo (chapter 13.11): gradient descent step by step, with three learning rates. */

const TEXTE = {
  de: {
    titel: 'Gradientenabstieg',
    lernrate: 'Lernrate',
    raten: ['zu klein', 'passend', 'zu groß'],
    schritt: 'Ein Schritt',
    zehn: 'Zehn Schritte',
    zurueck: 'Zurücksetzen',
    gerade: 'Das Modell: Punkte = w × Stunden',
    tal: 'Der Verlust für jedes w',
    geradeAlt: (w: string) => `Fünf Messpunkte und die Gerade mit der Steigung ${w}`,
    talAlt: (w: string, loss: string) =>
      `Verlustkurve in Form eines Tals. Aktuelle Position: w = ${w}, Verlust ${loss}`,
    schritte: 'Schritte',
    verlust: 'Verlust',
    locale: 'de-DE',
  },
  en: {
    titel: 'Gradient descent',
    lernrate: 'Learning rate',
    raten: ['too small', 'just right', 'too large'],
    schritt: 'One step',
    zehn: 'Ten steps',
    zurueck: 'Reset',
    gerade: 'The model: points = w × hours',
    tal: 'The loss for every w',
    geradeAlt: (w: string) => `Five measured points and the line with slope ${w}`,
    talAlt: (w: string, loss: string) =>
      `Loss curve shaped like a valley. Current position: w = ${w}, loss ${loss}`,
    schritte: 'Steps',
    verlust: 'Loss',
    locale: 'en-US',
  },
}

// The same data as in the example above the demo.
const HOURS = [1, 2, 3, 4, 5]
const POINTS = [12, 19, 31, 42, 48]
const RATES = [0.002, 0.02, 0.1]

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length
const lossOf = (w: number) => mean(HOURS.map((h, i) => (w * h - POINTS[i]) ** 2))
const gradientOf = (w: number) => mean(HOURS.map((h, i) => 2 * (w * h - POINTS[i]) * h))

// Both plots share one size; `W_MIN` to `W_MAX` is the visible part of the valley.
const WIDTH = 280
const HEIGHT = 170
const W_MIN = -8
const W_MAX = 28
const LOSS_MAX = lossOf(W_MAX)
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const lineX = (hours: number) => 20 + (hours / 6) * (WIDTH - 40)
const lineY = (points: number) => HEIGHT - 20 - (points / 60) * (HEIGHT - 40)
const valleyX = (w: number) => 10 + ((w - W_MIN) / (W_MAX - W_MIN)) * (WIDTH - 20)
const valleyY = (loss: number) => HEIGHT - 20 - (loss / LOSS_MAX) * (HEIGHT - 40)

const VALLEY = Array.from({ length: 61 }, (_, i) => W_MIN + (i / 60) * (W_MAX - W_MIN))
  .map((w, i) => `${i ? 'L' : 'M'}${valleyX(w).toFixed(1)} ${valleyY(lossOf(w)).toFixed(1)}`)
  .join(' ')

export function GradientDemo() {
  const t = TEXTE[useSprache().sprache]
  const group = useId()
  const [rate, setRate] = useState(1)
  // Every value of w so far - the last one is the current one.
  const [path, setPath] = useState([0])

  const w = path[path.length - 1]
  const number = (value: number, digits: number) =>
    value.toLocaleString(t.locale, {
      maximumFractionDigits: digits,
      notation: Math.abs(value) >= 1e6 ? 'scientific' : 'standard',
    })
  const step = (count: number) =>
    setPath((old) => {
      const next = [...old]
      for (let i = 0; i < count; i++) {
        const current = next[next.length - 1]
        next.push(current - RATES[rate] * gradientOf(current))
      }
      return next
    })

  const visible = (value: number) => ({
    x: valleyX(clamp(value, W_MIN, W_MAX)),
    y: valleyY(lossOf(clamp(value, W_MIN, W_MAX))),
  })
  const plot = 'w-full rounded-lg bg-slate-50 dark:bg-slate-950'

  return (
    <Demo titel={t.titel}>
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">{t.lernrate}</legend>
        <div className="flex flex-wrap gap-2">
          {RATES.map((value, i) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm has-checked:border-brand-500 has-checked:bg-brand-50 dark:border-slate-700 dark:has-checked:bg-brand-700/20"
            >
              <input
                type="radio"
                name={group}
                checked={rate === i}
                onChange={() => {
                  setRate(i)
                  setPath([0])
                }}
                className="accent-brand-600"
              />
              <span className="font-mono">{value.toLocaleString(t.locale)}</span>
              <span className="text-slate-600 dark:text-slate-400">{t.raten[i]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <figure>
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label={t.geradeAlt(number(w, 2))}
            className={plot}
          >
            <path
              d={`M20 10V${HEIGHT - 20}H${WIDTH - 10}`}
              className="fill-none stroke-slate-300 dark:stroke-slate-700"
            />
            <line
              x1={lineX(0)}
              y1={lineY(0)}
              x2={lineX(6)}
              y2={lineY(clamp(w, -60, 60) * 6)}
              strokeWidth={2.5}
              className="stroke-brand-600 dark:stroke-brand-400"
            />
            {HOURS.map((h, i) => (
              <circle
                key={h}
                cx={lineX(h)}
                cy={lineY(POINTS[i])}
                r={4.5}
                className="fill-slate-700 dark:fill-slate-200"
              />
            ))}
          </svg>
          <figcaption className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{t.gerade}</figcaption>
        </figure>
        <figure>
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label={t.talAlt(number(w, 2), number(lossOf(w), 1))}
            className={plot}
          >
            <path d={VALLEY} strokeWidth={2} className="fill-none stroke-slate-400 dark:stroke-slate-500" />
            <polyline
              points={path
                .slice(-12)
                .map((value) => `${visible(value).x},${visible(value).y}`)
                .join(' ')}
              strokeWidth={1.5}
              strokeDasharray="4 3"
              className="fill-none stroke-brand-500"
            />
            <circle
              cx={visible(w).x}
              cy={visible(w).y}
              r={6}
              className="fill-brand-600 dark:fill-brand-400"
            />
          </svg>
          <figcaption className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{t.tal}</figcaption>
        </figure>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button onClick={() => step(1)}>{t.schritt}</Button>
        <Button variante="sekundaer" onClick={() => step(10)}>
          {t.zehn}
        </Button>
        <Button variante="sekundaer" onClick={() => setPath([0])}>
          {t.zurueck}
        </Button>
      </div>
      <div className="grid gap-2 sm:grid-cols-3" aria-live="polite">
        <Wert label={t.schritte}>{path.length - 1}</Wert>
        <Wert label="w">{number(w, 3)}</Wert>
        <Wert label={t.verlust}>{number(lossOf(w), 2)}</Wert>
      </div>
    </Demo>
  )
}
