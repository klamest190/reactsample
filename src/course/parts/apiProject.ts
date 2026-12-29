import { createElement, lazy } from 'react'
import { apiSteps } from '../apiProject/meta'
import type { Teil } from './types'

export const apiProjektTeil: Teil = {
  id: 'api-projekt',
  nummer: 12,
  titel: { de: 'Projekt: ToDo-API', en: 'Project: Todo API' },
  kurztitel: { de: 'API-Projekt', en: 'API Project' },
  bereich: 'backend',
  // The steps bring their own editors; blocks for Java and Spring are in the playgrounds of parts 7 and 8.
  playground: false,
  beschreibung: {
    de: 'Das Backend zur ToDo-App in 9 Schritten: von reinen Java-Klassen über REST, Datenbank und eigene Tests bis zu Docker Compose - und einer Challenge ohne Vorlage.',
    en: 'The backend of the todo app in 9 steps: from plain Java classes through REST, a database and your own tests to Docker Compose - and a challenge without a template.',
  },
  kapitel: apiSteps.map((step) => {
    const Page = lazy(() =>
      Promise.all([import('../project/ProjectStep'), import('../apiProject/steps')]).then(([page, { apiStepContents }]) => ({
        default: () => createElement(page.ProjektSchritt, { id: step.id, steps: apiSteps, contents: apiStepContents }),
      })),
    )
    return { ...step, Komponente: { de: Page, en: Page } }
  }),
}
