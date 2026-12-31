import { ART } from './courseArtShapes'

/** Decorative: the name of the course always stands next to it. The caller sets the width. */
export function CourseArt({ course, className = '' }: { course: string; className?: string }) {
  return (
    <span aria-hidden data-course-art={course} className={`block aspect-4/3 shrink-0 overflow-hidden rounded-lg bg-brand-100 dark:bg-brand-950 ${className}`}>
      <svg viewBox="0 0 160 120" className="size-full">
        {ART[course]}
      </svg>
    </span>
  )
}
