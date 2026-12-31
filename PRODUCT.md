# Product

<!-- impeccable:product-schema 1 -->

<!-- Derived from README.md, CLAUDE.md and the course data on 2026-12-31. Not confirmed in an interview;
     inferred points are marked. -->

## Platform

web

## Users

One self-learner who works through the course at a desk in long sessions and looks things up on the phone
(inferred), plus anyone who opens the public repository. German and English speakers.

## Product Purpose

An interactive course that leads from the first line of JavaScript through frontend and backend to AI with Claude
Code and Python. Success: the learner continues where they stopped, writes working code in every session and sees
the courses fill up.

## Positioning

Every example really runs in the browser: JavaScript, TypeScript and React natively, Java and Spring Boot on a
runtime of the project, PostgreSQL and CPython as WebAssembly, Docker and Claude Code as simulators. No account, no
server, nothing locked.

## Capabilities and Constraints

- 13 courses, 124 chapters, about 190 extra exercises, glossary, playground with one editor per course.
- Progress, quiz results, solved exercises and written code live in `localStorage` only. Keys and chapter ids must not change.
- Hash routes; saved links to chapters, sections, glossary entries and projects stay valid.
- German and English, light and dark, phone and desktop, WCAG AA (checked by `npm run e2e:pages`).
- The first download stays small; everything heavy is loaded on demand. No CDN, no third-party requests.

## Terminology

"Kurs"/"course" is one of the 13 parts; its number is shown as "Teil 7"/"Part 7" because the texts refer to it that
way. "Kapitel"/"chapter" is one lesson and consists of steps ("Schritt"/"step"): its
sections, quiz with summary, more exercises. Exercises have four levels: predict, find the bug, complete, write freely.

## Brand Commitments

Name "Lernpfad" / "Learning Path" and the path mark (start point, line, goal). No emoji in the interface.
