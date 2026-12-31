import { useLayoutEffect, useRef } from 'react'

/** One section of a chapter - an entry of the outline, and a step of the lesson. */
export type Abschnittseintrag = { id: string; titel: string }

/** Steps that are not a section of the text: quiz with summary, and the extra exercises. */
export const STEP_CHECK = 'quiz'
export const STEP_EXERCISES = 'uebungen'

/**
 * Collects the sections of a chapter and reports them upwards.
 *
 * Why through the DOM? The chapter is a component loaded with lazy(). The chapter page gets it as
 * <Inhalt /> and cannot read its children - React elements cannot be searched from outside.
 * Counting while rendering would be impure (StrictMode warns about exactly that). In the effect the
 * order is settled and the DOM is the source of truth.
 *
 * Every block of the chapter gets `data-step`: its own section, or - for what follows the last
 * section (quiz and summary) - STEP_CHECK. The chapter page shows one step at a time with it.
 *
 * It stands INSIDE <Suspense>, so the effect runs only once the chapter is there, and renders only
 * an inert marker to find its parent: a ref of the parent itself is not attached yet at that point.
 * A layout effect: the page must not flash the whole chapter before it shows the first step.
 */
export function GliederungMelden({
  checkTitle,
  melden,
}: {
  checkTitle: string
  melden: (eintraege: Abschnittseintrag[]) => void
}) {
  const marker = useRef<HTMLTemplateElement>(null)

  useLayoutEffect(() => {
    const el = marker.current?.parentElement
    if (!el) return

    const eintraege: Abschnittseintrag[] = []
    // Direct children only - not the <section> elements inside embedded demos.
    const blocks = [...el.children].filter((child): child is HTMLElement => child instanceof HTMLElement && child !== marker.current)
    const isSection = (block: HTMLElement) => block.tagName === 'SECTION' && block.querySelector(':scope > h2') !== null
    const last = blocks.findLastIndex(isSection)
    blocks.forEach((block, i) => {
      if (isSection(block)) {
        const id = block.dataset.anchor || `abschnitt-${eintraege.length + 1}`
        block.id = id
        eintraege.push({ id, titel: block.querySelector(':scope > h2')!.textContent ?? '' })
      } else if (last >= 0 && i > last && eintraege.at(-1)?.id !== STEP_CHECK) {
        block.id = STEP_CHECK
        block.classList.add('scroll-mt-24')
        eintraege.push({ id: STEP_CHECK, titel: checkTitle })
      }
      block.dataset.step = eintraege.at(-1)?.id ?? 'abschnitt-1'
    })
    melden(eintraege)

    // Empty it on a change of chapter, otherwise the outline shows the old sections for a moment.
    return () => melden([])
  }, [checkTitle, melden])

  return <template ref={marker} />
}
