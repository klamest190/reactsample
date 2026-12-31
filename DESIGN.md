---
name: Lernpfad
description: A coding platform played straight - catalogue, course, lesson, exercises, playground.
colors:
  accent: "oklch(0.52 0.21 259)"
  accent-hover: "oklch(0.45 0.185 260)"
  accent-on-dark: "oklch(0.71 0.15 258)"
  accent-tint: "oklch(0.935 0.035 258)"
  navy: "#0f172a"
  navy-deep: "#020617"
  ground: "#f8fafc"
  surface: "#ffffff"
  line: "#e2e8f0"
  text: "#0f172a"
  text-muted: "#475569"
typography:
  title:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
  section:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
  lead:
    fontSize: "1.25rem"
    lineHeight: 1.625
  body:
    fontSize: "1rem"
    lineHeight: 1.625
  interface:
    fontSize: "0.875rem"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.8125rem"
rounded:
  control: "8px"
  surface: "12px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  code-pane:
    backgroundColor: "{colors.navy}"
    typography: "{typography.code}"
    rounded: "{rounded.surface}"
---

# Design

## Overview

The familiar pattern of coding platforms, done carefully: a course catalogue, a page per course, a lesson in steps with
its course content beside it, a list of all exercises, a playground. Every screen has one obvious next step. The look is
white paper, one cobalt accent, dark code - and a picture of its own for every course. Tokens live in `src/index.css`, shared blocks in `src/components/Ui.tsx`.

## Colors

- **One accent, cobalt (`brand-*`)**: the main action, the current position, progress. Never decoration.
- **Navy (`slate-900`, `slate-950`)** in both colour schemes: code, and only code. Header and page heads are light.
- **Course pictures** use four tones of the accent on `brand-100` (dark: `brand-950`). Everything else is neutral slate.
- Green means only "code ran" or "test passed", red "failed". Hints use sky, amber and emerald boxes.
- Contrast at least 4.5:1: `slate-600` on tints, `slate-500` on white, `dark:text-slate-400`, `slate-300` on navy.

## Typography

Atkinson Hyperlegible Next for all text (clear I/l/1 and 0/O, read for hours), JetBrains Mono for code only. Steps:
`text-xs` meta, `text-sm` interface, `text-base` body, `text-xl` lead, `text-2xl` sections, `text-4xl` page title
(`text-3xl` on phones). Step titles of a lesson are `text-3xl`, the headline of the start page is `text-5xl`. Sentence case, no letter-spaced labels. Text lines end at `max-w-3xl`.

## Layout

- Header 56px, sticky. Below `md` the four areas stand in their own row under it.
- Pages use `PAGE` (max 80rem). The playground uses the full width.
- Start page: areas as paths - the area on the left stays in view, its courses follow as rows. No card grid.
- Course page: chapters in units (`src/course/units.ts`), prior knowledge on the right.
- Lesson: course content (18rem, collapsible, overlay below `lg`) with the steps of the open chapter, one centred
  column of 48rem, lesson bar sticky at the bottom. One step per page; "Everything on one page" is a choice.
- `wide:` puts the output next to the code.

## Elevation & Depth

Flat. Surfaces are separated by a one-pixel line or a tint. Only overlays (search, suggestions) have a shadow.

## Shapes

8px for controls, 12px for surfaces. Full rounding only for chapter chips and progress marks.

## Components

- **ProgressMark**: ring, ring with a core, filled with a check. The one sign for progress.
- **ProgressBar**: always with its numbers next to it.
- **LessonBar**: back, position, title of the next step, one action. Its upper edge is the progress, one piece per step.
- **CourseArt**: the picture of a course, 4:3, flat shapes on an 8px grid, no outlines, no gradients. It shows the idea
  of the course (a list becomes a new list, containers are stacked), never a logo. Same picture everywhere.
- **Code panes** carry the class `dark`, so their `dark:` variants apply in both schemes. Previews of learners' code
  never stand inside one.
- **LevelBadge**: one to four bars plus the name, neutral.
- **Icons**: own set in `Icon.tsx`, 24px grid, stroke 2, single-coloured, only where they carry meaning.

## Do's and Don'ts

- Do give every screen exactly one filled cobalt button in view (editors have their own run button).
- Do keep touch targets at 44px (`pointer-coarse:`).
- Don't add a colour per course or area - the pictures tell them apart.
- Don't build a page from equal cards with icon, heading and text.
- Don't use gradients, patterns, glass, side stripes on boxes or emoji.
- Don't put a control on top of code.
