import type { ComposeResult, ComposeService } from '../../../docker/compose'
import { http } from '../../../learning/source'
import type { SchrittInhalt } from '../../project/steps/types'
import { t } from '../../project/steps/types'
import { STEP_8, STEP_8_START, STEP_9, STEP_9_PROPERTIES, STEP_9_START } from '../code'

const service = (r: ComposeResult, name: string): ComposeService | undefined => r.model?.services.find((s) => s.name === name)
const published = (s: ComposeService | undefined) => (s?.ports ?? []).filter((p) => p.host !== null)
const isVariable = (value: string | undefined) => Boolean(value?.startsWith('${'))

const FOOD_AND_TRAIN = `POST /api/expenses
{"title": "Bread", "amountCents": 350, "category": "FOOD"}
→ 201 {"id": 1, "title": "Bread", "amountCents": 350, "category": "FOOD"}
POST /api/expenses
{"title": "Train ticket", "amountCents": 4900, "category": "TRAVEL"}
→ 201 {"id": 2}
POST /api/expenses
{"title": "Cheese", "amountCents": 720, "category": "FOOD"}
→ 201 {"id": 3}
`

/** Steps 8 and 9: all containers together, and an API of your own. */
export const finishSteps: Record<string, SchrittInhalt> = {
  'api-8-compose': {
    mode: 'compose',
    einleitung: {
      de: 'Drei Programme gehören jetzt zusammen: die React-App, deine API und PostgreSQL. Mit **Docker Compose** beschreibst du sie in einer Datei und startest alles mit `docker compose up` ([[docker-compose]]).\n\nDiesmal bleibt nur eine Tür offen: der Webserver mit der React-App. Er liefert die Seite aus und reicht Anfragen an `/api` intern an deine API weiter. API und Datenbank sind von außen nicht erreichbar - was nicht offen ist, kann auch niemand angreifen.',
      en: 'Three programs now belong together: the React app, your API and PostgreSQL. With **Docker Compose** you describe them in one file and start everything with `docker compose up` ([[docker-compose]]).\n\nThis time only one door stays open: the web server with the React app. It serves the page and passes requests to `/api` on to your API internally. API and database cannot be reached from outside - what is not open cannot be attacked.',
    },
    anforderungen: {
      de: [
        '`db`: `postgres:17` mit Datenbank und Benutzer `todo`, einem Volume für `/var/lib/postgresql/data` und einem Healthcheck',
        '`api`: gebaut aus `./todo-api`, mit den drei `SPRING_DATASOURCE_…`-Variablen; startet erst, wenn die Datenbank „healthy“ ist',
        '`web`: gebaut aus `./todo-web`, erreichbar unter http://localhost:8080 (nginx lauscht im Container auf Port 80)',
        'Das Passwort steht nicht in der Datei, sondern kommt an beiden Stellen aus `${DB_PASSWORD}`',
        'Die Umgebungsvariable `TODO_MAXOPEN` setzt die Obergrenze aus Schritt 6 auf 50',
        'Nur `web` veröffentlicht einen Port',
      ],
      en: [
        '`db`: `postgres:17` with database and user `todo`, a volume for `/var/lib/postgresql/data` and a healthcheck',
        '`api`: built from `./todo-api`, with the three `SPRING_DATASOURCE_…` variables; starts only when the database is “healthy”',
        '`web`: built from `./todo-web`, reachable at http://localhost:8080 (nginx listens on port 80 inside the container)',
        'The password is not in the file but comes from `${DB_PASSWORD}` in both places',
        'The environment variable `TODO_MAXOPEN` sets the limit from step 6 to 50',
        'Only `web` publishes a port',
      ],
    },
    start: STEP_8_START,
    solution: STEP_8,
    hints: {
      de: [
        'Beginne mit `db` und starte zwischendurch: `environment` mit `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`. Das Volume steht zweimal in der Datei: beim Service und ganz unten unter `volumes:`.',
        'Healthcheck: `test: ["CMD-SHELL", "pg_isready -U todo"]`. Die API wartet mit `depends_on:` → `db:` → `condition: service_healthy`.',
        'Im Netzwerk von Compose heißt die Datenbank wie ihr Service: `jdbc:postgresql://db:5432/todo`.',
        'Aus `todo.max-open` wird als Umgebungsvariable `TODO_MAXOPEN`: Punkte werden zu Unterstrichen, Bindestriche fallen weg, alles groß.',
      ],
      en: [
        'Start with `db` and run it in between: `environment` with `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`. The volume appears twice in the file: at the service and at the very bottom under `volumes:`.',
        'Healthcheck: `test: ["CMD-SHELL", "pg_isready -U todo"]`. The API waits with `depends_on:` → `db:` → `condition: service_healthy`.',
        'In the compose network the database is called like its service: `jdbc:postgresql://db:5432/todo`.',
        'As an environment variable, `todo.max-open` becomes `TODO_MAXOPEN`: dots turn into underscores, dashes disappear, all upper case.',
      ],
    },
    tests: [
      { name: t('Alle drei Container laufen', 'All three containers are running'), compose: (r) => r.ok && ['db', 'api', 'web'].every((name) => r.containers.some((c) => c.service === name && c.running)) },
      { name: t('Die React-App antwortet auf http://localhost:8080', 'The React app answers on http://localhost:8080'), compose: (r) => r.urls.some((u) => u.service === 'web' && u.url === 'http://localhost:8080' && u.ok) },
      { name: t('API und Datenbank sind von außen nicht erreichbar', 'API and database cannot be reached from outside'), compose: (r) => Boolean(service(r, 'api') && service(r, 'db')) && !published(service(r, 'api')).length && !published(service(r, 'db')).length },
      { name: t('Die API nutzt die Datenbank und wartet, bis sie bereit ist', 'The API uses the database and waits until it is ready'), compose: (r) => Boolean(service(r, 'api')?.environment.SPRING_DATASOURCE_URL && service(r, 'api')?.dependsOn.some((d) => d.service === 'db' && d.condition === 'service_healthy')) },
      { name: t('Die Daten liegen in einem benannten Volume', 'The data lives in a named volume'), compose: (r) => Boolean(service(r, 'db')?.volumes.some((v) => v.named && v.target.startsWith('/var/lib/postgresql'))) },
      { name: t('Das Passwort kommt an beiden Stellen aus einer Variable', 'The password comes from a variable in both places'), compose: (r) => isVariable(service(r, 'db')?.environment.POSTGRES_PASSWORD) && isVariable(service(r, 'api')?.environment.SPRING_DATASOURCE_PASSWORD) },
      { name: t('TODO_MAXOPEN ist 50', 'TODO_MAXOPEN is 50'), compose: (r) => service(r, 'api')?.environment.TODO_MAXOPEN === '50' },
    ],
  },

  'api-9-challenge': {
    mode: 'spring',
    einleitung: {
      de: 'Jetzt ohne Vorlage: Du baust das Backend für ein **Haushaltsbuch**. Alles, was du brauchst, kennst du aus den Schritten 1 bis 6 - nur sagt dir diesmal niemand, welche Klassen es geben soll.\n\nGeld wird in ganzen **Cent** gespeichert, nie als `double`: `0.1 + 0.2` ist dort `0.30000000000000004`, und solche Fehler summieren sich.\n\nEin guter Weg: ein Endpunkt, ein grüner Test, dann der nächste. Danach zeigt dir die Übersichtsseite des Projekts, wie du die Todo-API mit echtem Spring Boot und Docker auf deinem Rechner nachbaust.',
      en: 'Now without a template: you build the backend for a **household budget**. You know everything you need from steps 1 to 6 - only this time nobody tells you which classes there should be.\n\nMoney is stored in whole **cents**, never as a `double`: there `0.1 + 0.2` is `0.30000000000000004`, and such errors add up.\n\nA good way: one endpoint, one green test, then the next one. Afterwards the overview page of the project shows you how to rebuild the todo API with real Spring Boot and Docker on your own computer.',
    },
    anforderungen: {
      de: [
        'Eine Ausgabe hat `id`, `title`, `amountCents` und `category` (`FOOD`, `HOME`, `TRAVEL`, `OTHER`) und liegt in der Datenbank',
        '`POST /api/expenses` legt an (201). 400 bei leerem oder über 60 Zeichen langem Titel, bei weniger als 1 Cent und bei fehlender oder unbekannter Kategorie',
        '`GET /api/expenses` liefert alle Ausgaben, die neueste zuerst; `?category=FOOD` filtert',
        '`GET`, `PUT` und `DELETE /api/expenses/{id}`: lesen, komplett ersetzen, löschen (204). Unbekannte id: 404 mit `"detail": "Expense 99 not found"`',
        '`GET /api/expenses/summary` liefert `totalCents` und unter `byCategory` die Summe je Kategorie',
        'Würde eine neue Ausgabe die Gesamtsumme über `expenses.limit-cents` heben: 409 mit `"detail": "Limit of 100000 cents exceeded"`',
      ],
      en: [
        'An expense has `id`, `title`, `amountCents` and `category` (`FOOD`, `HOME`, `TRAVEL`, `OTHER`) and is stored in the database',
        '`POST /api/expenses` creates one (201). 400 for a blank title or one over 60 characters, for less than 1 cent and for a missing or unknown category',
        '`GET /api/expenses` returns all expenses, newest first; `?category=FOOD` filters',
        '`GET`, `PUT` and `DELETE /api/expenses/{id}`: read, replace completely, delete (204). Unknown id: 404 with `"detail": "Expense 99 not found"`',
        '`GET /api/expenses/summary` returns `totalCents` and, under `byCategory`, the sum per category',
        'If a new expense would lift the total above `expenses.limit-cents`: 409 with `"detail": "Limit of 100000 cents exceeded"`',
      ],
    },
    start: STEP_9_START,
    solution: STEP_9,
    properties: STEP_9_PROPERTIES,
    hints: {
      de: [
        'Reihenfolge: Enum, Entity, Repository, Controller mit `POST` und `GET`. Erst wenn das läuft, kommen Service-Regeln und Fehler dazu.',
        'Prüfregeln für die Anfrage: `@NotBlank @Size(max = 60) String title, @Min(1) int amountCents, @NotNull Category category`.',
        'Neueste zuerst liefert schon der Methodenname: `findAllByOrderByIdDesc()` und `findByCategoryOrderByIdDesc(Category category)`.',
        'Für die Summe je Kategorie: `Map<Category, Integer> byCategory = new TreeMap<>();` und in einer Schleife `byCategory.merge(e.getCategory(), e.getAmountCents(), Integer::sum);`',
        'Die Summe gibst du als Record zurück: `record Summary(long totalCents, Map<Category, Integer> byCategory) {}`. Dieselbe Methode hilft bei der Obergrenze.',
      ],
      en: [
        'Order: enum, entity, repository, controller with `POST` and `GET`. Only when that works, add service rules and errors.',
        'Validation rules for the request: `@NotBlank @Size(max = 60) String title, @Min(1) int amountCents, @NotNull Category category`.',
        'Newest first is already in the method name: `findAllByOrderByIdDesc()` and `findByCategoryOrderByIdDesc(Category category)`.',
        'For the sum per category: `Map<Category, Integer> byCategory = new TreeMap<>();` and in a loop `byCategory.merge(e.getCategory(), e.getAmountCents(), Integer::sum);`',
        'Return the sum as a record: `record Summary(long totalCents, Map<Category, Integer> byCategory) {}`. The same method helps with the limit.',
      ],
    },
    tests: [
      { name: t('Anlegen und einzeln lesen', 'Create and read one'), http: FOOD_AND_TRAIN + 'GET /api/expenses/2\n→ 200 {"title": "Train ticket", "amountCents": 4900, "category": "TRAVEL"}' },
      { name: t('Alle Ausgaben, neueste zuerst', 'All expenses, newest first'), http: FOOD_AND_TRAIN + 'GET /api/expenses\n→ 200 [{"id": 3}, {"id": 2}, {"id": 1}]' },
      { name: t('Nach Kategorie filtern', 'Filter by category'), http: FOOD_AND_TRAIN + 'GET /api/expenses?category=FOOD\n→ 200 [{"id": 3}, {"id": 1}]\nGET /api/expenses?category=HOME\n→ 200 []' },
      {
        name: t('Ungültige Ausgaben: 400', 'Invalid expenses: 400'),
        http: [
          'POST /api/expenses\n{"title": " ", "amountCents": 100, "category": "FOOD"}\n→ 400',
          `POST /api/expenses\n{"title": "${'x'.repeat(61)}", "amountCents": 100, "category": "FOOD"}\n→ 400`,
          'POST /api/expenses\n{"title": "Bread", "amountCents": 0, "category": "FOOD"}\n→ 400',
          'POST /api/expenses\n{"title": "Bread", "amountCents": 100}\n→ 400',
          'POST /api/expenses\n{"title": "Bread", "amountCents": 100, "category": "PETS"}\n→ 400',
          'GET /api/expenses\n→ 200 []',
        ].join('\n'),
      },
      { name: t('PUT ersetzt eine Ausgabe', 'PUT replaces an expense'), http: FOOD_AND_TRAIN + 'PUT /api/expenses/1\n{"title": "Bread rolls", "amountCents": 420, "category": "OTHER"}\n→ 200 {"id": 1, "title": "Bread rolls", "amountCents": 420, "category": "OTHER"}\nGET /api/expenses/1\n→ 200 {"title": "Bread rolls", "amountCents": 420, "category": "OTHER"}' },
      { name: t('DELETE löscht mit 204', 'DELETE removes with 204'), http: FOOD_AND_TRAIN + 'DELETE /api/expenses/2\n→ 204\nGET /api/expenses\n→ 200 [{"id": 3}, {"id": 1}]' },
      {
        name: t('Unbekannte id: 404 mit Erklärung', 'Unknown id: 404 with an explanation'),
        http: http`
          GET /api/expenses/99
          → 404 {"detail": "Expense 99 not found"}
          PUT /api/expenses/99
          {"title": "Bread", "amountCents": 100, "category": "FOOD"}
          → 404 {"detail": "Expense 99 not found"}
          DELETE /api/expenses/99
          → 404 {"detail": "Expense 99 not found"}
        `,
      },
      { name: t('Summe gesamt und je Kategorie', 'Total and sum per category'), http: FOOD_AND_TRAIN + 'GET /api/expenses/summary\n→ 200 {"totalCents": 5970, "byCategory": {"FOOD": 1070, "TRAVEL": 4900}}' },
      {
        name: t('Die Obergrenze gilt und lässt sich einstellen', 'The limit applies and is configurable'),
        properties: 'expenses.limit-cents=1000',
        http: http`
          POST /api/expenses
          {"title": "Bread", "amountCents": 400, "category": "FOOD"}
          → 201
          POST /api/expenses
          {"title": "Cinema", "amountCents": 601, "category": "OTHER"}
          → 409 {"detail": "Limit of 1000 cents exceeded"}
          POST /api/expenses
          {"title": "Cinema", "amountCents": 600, "category": "OTHER"}
          → 201
        `,
      },
    ],
  },
}
