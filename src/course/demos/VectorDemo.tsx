import { useId, useState } from 'react'
import { Demo, Wert } from '../../components/Ui'
import { useSprache } from '../../i18n/LanguageContext'

/** Live demo (chapter 13.13): cosine similarity only looks at the angle between two vectors, not at their length. */

const TEXTE = {
  de: {
    titel: 'Kosinus-Ähnlichkeit',
    winkel: 'Winkel zwischen a und b',
    laenge: 'Länge von b',
    bild: (winkel: number) => `Zwei Pfeile a und b mit gemeinsamem Ursprung, dazwischen ${winkel} Grad`,
    aehnlichkeit: 'Kosinus-Ähnlichkeit',
    urteil: ['sehr ähnlich', 'verwandt', 'nichts gemeinsam', 'entgegengesetzt'],
    hinweis: 'Verändere die Länge: Die Ähnlichkeit bleibt gleich.',
    locale: 'de-DE',
  },
  en: {
    titel: 'Cosine similarity',
    winkel: 'Angle between a and b',
    laenge: 'Length of b',
    bild: (winkel: number) => `Two arrows a and b from the same origin, ${winkel} degrees apart`,
    aehnlichkeit: 'Cosine similarity',
    urteil: ['very similar', 'related', 'nothing in common', 'opposite'],
    hinweis: 'Change the length: the similarity stays the same.',
    locale: 'en-US',
  },
}

const ORIGIN = { x: 150, y: 140 }

function Arrow({
  angle,
  length,
  name,
  className,
}: {
  angle: number
  length: number
  name: string
  className: string
}) {
  const radians = (angle * Math.PI) / 180
  const at = (distance: number, side = 0) => ({
    x: ORIGIN.x + Math.cos(radians) * distance - Math.sin(radians) * side,
    y: ORIGIN.y - Math.sin(radians) * distance - Math.cos(radians) * side,
  })
  const tip = at(length)
  const [left, right, label] = [at(length - 11, 6), at(length - 11, -6), at(length + 13)]
  const end = at(length - 9)
  return (
    <g className={className}>
      <line x1={ORIGIN.x} y1={ORIGIN.y} x2={end.x} y2={end.y} strokeWidth={3} stroke="currentColor" />
      <polygon points={`${tip.x},${tip.y} ${left.x},${left.y} ${right.x},${right.y}`} fill="currentColor" />
      <text
        x={label.x}
        y={label.y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="currentColor"
        className="font-mono text-sm font-semibold"
      >
        {name}
      </text>
    </g>
  )
}

export function VectorDemo() {
  const t = TEXTE[useSprache().sprache]
  const id = useId()
  const [angle, setAngle] = useState(35)
  const [length, setLength] = useState(90)

  const cosine = Math.cos((angle * Math.PI) / 180)
  const verdict = t.urteil[cosine > 0.85 ? 0 : cosine > 0.3 ? 1 : cosine > -0.3 ? 2 : 3]
  const sliders = [
    { id: id + 'angle', label: t.winkel, value: angle, set: setAngle, min: 0, max: 180, text: `${angle}°` },
    {
      id: id + 'length',
      label: t.laenge,
      value: length,
      set: setLength,
      min: 40,
      max: 110,
      text: (length / 100).toLocaleString(t.locale),
    },
  ]

  return (
    <Demo titel={t.titel}>
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <svg
          viewBox="0 0 300 165"
          role="img"
          aria-label={t.bild(angle)}
          className="w-full rounded-lg bg-slate-50 dark:bg-slate-950"
        >
          <path d="M20 140H280M150 12V155" className="fill-none stroke-slate-300 dark:stroke-slate-700" />
          <Arrow angle={0} length={100} name="a" className="text-slate-700 dark:text-slate-200" />
          <Arrow angle={angle} length={length} name="b" className="text-brand-600 dark:text-brand-400" />
        </svg>
        <div className="space-y-3">
          {sliders.map((slider) => (
            <div key={slider.id}>
              <label htmlFor={slider.id} className="flex justify-between text-sm">
                {slider.label}
                <output htmlFor={slider.id} className="font-mono tabular-nums">
                  {slider.text}
                </output>
              </label>
              <input
                id={slider.id}
                type="range"
                min={slider.min}
                max={slider.max}
                value={slider.value}
                onChange={(e) => slider.set(Number(e.target.value))}
                className="h-11 w-full accent-brand-600"
              />
            </div>
          ))}
          <Wert label={t.aehnlichkeit}>
            {cosine.toLocaleString(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (
            {verdict})
          </Wert>
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.hinweis}</p>
        </div>
      </div>
    </Demo>
  )
}
