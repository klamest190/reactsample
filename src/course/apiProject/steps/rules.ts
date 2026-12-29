import type { SpringTestSpec } from '../../../learning/jsSandbox'
import { http } from '../../../learning/source'
import type { SchrittInhalt } from '../../project/steps/types'
import { t } from '../../project/steps/types'
import { STEP_4, STEP_5, STEP_6, STEP_6_PROPERTIES, STEP_7, STEP_7_START, withBug } from '../code'

const STILL_WORKS: SpringTestSpec = {
  name: t('Anlegen, abhaken, filtern und aufräumen gehen weiter', 'Creating, checking off, filtering and clearing still work'),
  http: http`
    POST /api/todos
    {"title": "Buy milk", "priority": "LOW"}
    → 201 {"id": 1, "title": "Buy milk", "priority": "LOW", "done": false}
    POST /api/todos
    {"title": "Learn Spring", "priority": "HIGH"}
    → 201 {"id": 2}
    GET /api/todos
    → 200 [{"id": 2}, {"id": 1}]
    PATCH /api/todos/1/toggle
    → 200 {"id": 1, "done": true}
    GET /api/todos?done=true
    → 200 [{"id": 1}]
    DELETE /api/todos/done
    → 204
    GET /api/todos
    → 200 [{"id": 2}]
  `,
}

const INVALID: SpringTestSpec = {
  name: t('Leere, fehlende und zu lange Titel werden mit 400 abgelehnt', 'Blank, missing and overlong titles are rejected with 400'),
  http: [
    'POST /api/todos\n{"title": "   ", "priority": "LOW"}\n→ 400',
    'POST /api/todos\n{"priority": "LOW"}\n→ 400',
    `POST /api/todos\n{"title": "${'x'.repeat(81)}"}\n→ 400`,
    `POST /api/todos\n{"title": "${'x'.repeat(80)}"}\n→ 201`,
  ].join('\n'),
}

const UNKNOWN: SpringTestSpec = {
  name: t('Unbekannte ids: 404 mit Erklärung', 'Unknown ids: 404 with an explanation'),
  http: http`
    PATCH /api/todos/99/toggle
    → 404 {"status": 404, "detail": "Todo 99 not found"}
    DELETE /api/todos/99
    → 404 {"detail": "Todo 99 not found"}
  `,
}

const DUPLICATE: SpringTestSpec = {
  name: t('Doppelter Titel: 409, egal wie groß geschrieben', 'Duplicate title: 409, no matter the case'),
  http: http`
    POST /api/todos
    {"title": "Buy milk"}
    → 201
    POST /api/todos
    {"title": "  buy MILK "}
    → 409 {"status": 409, "detail": "buy MILK already exists"}
    GET /api/todos
    → 200 [{"id": 1}]
  `,
}

/** Steps 4-7: validation, errors, configuration and tests. */
export const ruleSteps: Record<string, SchrittInhalt> = {
  'api-4-validierung': {
    mode: 'spring',
    einleitung: {
      de: 'Im Moment nimmt die API alles an: leere Titel, Todos ohne Priorität, Romane als Titel. Verlass dich nie darauf, dass das Frontend prüft - jeder kann Anfragen direkt schicken.\n\nAußerdem gibt der Controller die Entity selbst heraus. Damit landet jedes neue Feld der Tabelle sofort im JSON, auch ein internes. Eigene Typen für Anfrage und Antwort (**DTOs**) entkoppeln beides. Records passen dafür genau ([[spring-fehler]]).',
      en: 'Right now the API accepts anything: blank titles, todos without a priority, novels as titles. Never rely on the frontend to check - anyone can send requests directly.\n\nThe controller also hands out the entity itself. That way every new column of the table shows up in the JSON right away, even an internal one. Separate types for request and response (**DTOs**) decouple the two. Records are a perfect fit ([[spring-fehler]]).',
    },
    anforderungen: {
      de: [
        'Der Titel darf nicht leer sein und höchstens 80 Zeichen haben - sonst antwortet die API mit 400',
        'Fehlt die Priorität, wird es `NORMAL`',
        '`TodoResponse` ist ein Record mit `id`, `title`, `priority`, `done` und einer statischen Methode `from(Todo todo)`',
        'Kein Endpunkt gibt mehr eine `Todo`-Entity zurück',
      ],
      en: [
        'The title must not be blank and may have at most 80 characters - otherwise the API answers with 400',
        'If the priority is missing it becomes `NORMAL`',
        '`TodoResponse` is a record with `id`, `title`, `priority`, `done` and a static method `from(Todo todo)`',
        'No endpoint returns a `Todo` entity any more',
      ],
    },
    solution: STEP_4,
    requests: http`
      POST /api/todos
      {"title": "Buy milk"}

      POST /api/todos
      {"title": ""}

      GET /api/todos
    `,
    hints: {
      de: [
        '`record TodoRequest(@NotBlank @Size(max = 80) String title, Priority priority) {}`',
        'Die Regeln gelten erst, wenn vor dem Parameter `@Valid` steht: `create(@Valid @RequestBody TodoRequest request)`.',
        'Übergib dem Service die ganze Anfrage (`create(TodoRequest request)`). Dort wird aus einer fehlenden Priorität `NORMAL`.',
        '`static TodoResponse from(Todo todo) { … }` im Record - dann reicht im Stream `.map(TodoResponse::from)`.',
      ],
      en: [
        '`record TodoRequest(@NotBlank @Size(max = 80) String title, Priority priority) {}`',
        'The rules only apply with `@Valid` in front of the parameter: `create(@Valid @RequestBody TodoRequest request)`.',
        'Pass the whole request to the service (`create(TodoRequest request)`). That is where a missing priority becomes `NORMAL`.',
        '`static TodoResponse from(Todo todo) { … }` in the record - then `.map(TodoResponse::from)` is all the stream needs.',
      ],
    },
    tests: [
      INVALID,
      {
        name: t('Ohne Priorität wird es NORMAL', 'Without a priority it becomes NORMAL'),
        http: http`
          POST /api/todos
          {"title": "  Call Ada "}
          → 201 {"title": "Call Ada", "priority": "NORMAL"}
        `,
      },
      { name: t('TodoResponse.from übernimmt die Werte', 'TodoResponse.from copies the values'), expression: 'TodoResponse.from(new Todo("Tea", Priority.LOW)).title()', expected: 'Tea' },
      STILL_WORKS,
    ],
  },

  'api-5-fehler': {
    mode: 'spring',
    einleitung: {
      de: 'Schick einmal `PATCH /api/todos/99/toggle`: Die API antwortet mit **500**. Das heißt „der Server ist kaputt“ - dabei hat nur jemand nach etwas gefragt, das es nicht gibt. Und wer zweimal „Milch kaufen“ anlegt, bekommt kommentarlos ein Duplikat.\n\nGute Fehler sagen, **was** nicht stimmt. Der Service wirft dafür Exceptions mit sprechenden Namen, und eine einzige Klasse übersetzt sie in Antworten ([[spring-fehler]]). So bleibt der Service frei von HTTP.',
      en: 'Try sending `PATCH /api/todos/99/toggle`: the API answers with **500**. That means “the server is broken” - but someone only asked for something that does not exist. And creating “Buy milk” twice silently gives you a duplicate.\n\nGood errors say **what** is wrong. The service throws exceptions with telling names, and a single class translates them into answers ([[spring-fehler]]). That keeps the service free of HTTP.',
    },
    anforderungen: {
      de: [
        'Abhaken und Löschen einer unbekannten id: 404 mit `"detail": "Todo 99 not found"`',
        'Ein Titel, den es schon gibt: 409 mit `"detail": "buy MILK already exists"` - Groß- und Kleinschreibung und Leerzeichen am Rand zählen nicht',
        'Beide Antworten sind ein `ProblemDetail` und kommen aus einer `@RestControllerAdvice`-Klasse',
        'Ungültige Eingaben bleiben 400',
      ],
      en: [
        'Checking off or deleting an unknown id: 404 with `"detail": "Todo 99 not found"`',
        'A title that already exists: 409 with `"detail": "buy MILK already exists"` - upper and lower case and surrounding spaces do not matter',
        'Both answers are a `ProblemDetail` and come from one `@RestControllerAdvice` class',
        'Invalid input stays 400',
      ],
    },
    solution: STEP_5,
    requests: http`
      POST /api/todos
      {"title": "Buy milk"}

      POST /api/todos
      {"title": "buy milk"}

      PATCH /api/todos/99/toggle
    `,
    hints: {
      de: [
        'Eigene Exception: `class TodoNotFoundException extends RuntimeException { TodoNotFoundException(Long id) { super("Todo " + id + " not found"); } }`',
        'In der Advice-Klasse: `@ExceptionHandler(TodoNotFoundException.class) ProblemDetail notFound(TodoNotFoundException e) { return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage()); }`',
        'Im Repository genügt der Name `existsByTitleIgnoreCase(String title)`. Den Titel vorher mit `trim()` kürzen.',
        'Eine private Methode `load(Long id)` im Service lädt oder wirft - `toggle` und `delete` nutzen beide sie. Gelöscht wird dann mit `repository.delete(load(id))`.',
      ],
      en: [
        'Your own exception: `class TodoNotFoundException extends RuntimeException { TodoNotFoundException(Long id) { super("Todo " + id + " not found"); } }`',
        'In the advice class: `@ExceptionHandler(TodoNotFoundException.class) ProblemDetail notFound(TodoNotFoundException e) { return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage()); }`',
        'In the repository the name `existsByTitleIgnoreCase(String title)` is enough. Trim the title first.',
        'A private method `load(Long id)` in the service loads or throws - both `toggle` and `delete` use it. Deleting is then `repository.delete(load(id))`.',
      ],
    },
    tests: [UNKNOWN, DUPLICATE, INVALID, STILL_WORKS],
  },

  'api-6-konfig': {
    mode: 'spring',
    einleitung: {
      de: 'Wer 200 offene Todos hat, erledigt keins mehr. Die API soll deshalb eine **Obergrenze** haben - und zwar eine einstellbare, damit niemand für eine andere Zahl den Code ändern muss ([[spring-konfig]]).\n\nBeim Entwickeln nervt dagegen die leere Liste nach jedem Start. Beispieldaten helfen, dürfen aber nie auf dem echten Server landen. Dafür gibt es **Profile**: Die Bean mit den Daten existiert nur im Profil `dev`.',
      en: 'If you have 200 open todos, you finish none of them. So the API should have a **limit** - a configurable one, so nobody has to change code for a different number ([[spring-konfig]]).\n\nDuring development, on the other hand, the empty list after every start is annoying. Sample data helps but must never end up on the real server. That is what **profiles** are for: the bean with the data only exists in the profile `dev`.',
    },
    anforderungen: {
      de: [
        'Die Obergrenze kommt aus `todo.max-open` in `application.properties`; fehlt der Eintrag, gilt 20',
        'Gibt es schon so viele offene Todos, antwortet `POST` mit 409 und `"detail": "At most 3 open todos"` - erledigte zählen nicht mit',
        'Im Profil `dev` legt die Anwendung beim Start zwei Beispiel-Todos an, sonst keine',
      ],
      en: [
        'The limit comes from `todo.max-open` in `application.properties`; without the entry it is 20',
        'If there are already that many open todos, `POST` answers with 409 and `"detail": "At most 3 open todos"` - done ones do not count',
        'In the profile `dev` the application creates two sample todos at startup, otherwise none',
      ],
    },
    solution: STEP_6,
    properties: STEP_6_PROPERTIES,
    requests: http`
      GET /api/todos

      POST /api/todos
      {"title": "Buy milk"}
    `,
    hints: {
      de: [
        'In den Konstruktor von `TodoService` kommt ein zweiter Parameter: `@Value("${todo.max-open:20}") int maxOpen`. Hinter dem Doppelpunkt steht der Standardwert.',
        '`long countByDone(boolean done);` im Repository, dann im Service: `if (repository.countByDone(false) >= maxOpen) throw new TooManyTodosException(maxOpen);`',
        'Die Beispieldaten: eine Klasse mit `@Configuration` und `@Profile("dev")`, darin eine `@Bean`-Methode, die einen `CommandLineRunner` zurückgibt.',
        'Zum Ausprobieren entfernst du in der properties-Datei das `#` vor `spring.profiles.active=dev`. Für die Tests muss es wieder davor.',
      ],
      en: [
        'The constructor of `TodoService` gets a second parameter: `@Value("${todo.max-open:20}") int maxOpen`. The default follows the colon.',
        '`long countByDone(boolean done);` in the repository, then in the service: `if (repository.countByDone(false) >= maxOpen) throw new TooManyTodosException(maxOpen);`',
        'The sample data: a class with `@Configuration` and `@Profile("dev")`, containing a `@Bean` method that returns a `CommandLineRunner`.',
        'To try it, remove the `#` in front of `spring.profiles.active=dev` in the properties file. Put it back for the tests.',
      ],
    },
    tests: [
      {
        name: t('Das vierte offene Todo wird mit 409 abgelehnt', 'The fourth open todo is rejected with 409'),
        properties: 'todo.max-open=3',
        http: http`
          POST /api/todos
          {"title": "One"}
          → 201
          POST /api/todos
          {"title": "Two"}
          → 201
          POST /api/todos
          {"title": "Three"}
          → 201
          POST /api/todos
          {"title": "Four"}
          → 409 {"detail": "At most 3 open todos"}
          PATCH /api/todos/1/toggle
          POST /api/todos
          {"title": "Four"}
          → 201
        `,
      },
      {
        name: t('Die Grenze lässt sich einstellen', 'The limit is configurable'),
        properties: 'todo.max-open=1',
        http: http`
          POST /api/todos
          {"title": "One"}
          → 201
          POST /api/todos
          {"title": "Two"}
          → 409 {"detail": "At most 1 open todos"}
        `,
      },
      {
        name: t('Im Profil dev gibt es zwei Beispiel-Todos', 'In the profile dev there are two sample todos'),
        properties: 'spring.profiles.active=dev',
        http: http`
          GET /api/todos
          → 200 [{}, {}]
        `,
      },
      {
        name: t('Ohne Profil ist die Liste leer', 'Without a profile the list is empty'),
        http: http`
          GET /api/todos
          → 200 []
        `,
      },
      UNKNOWN,
      DUPLICATE,
      INVALID,
      STILL_WORKS,
    ],
  },

  'api-7-tests': {
    mode: 'http',
    einleitung: {
      de: 'Bisher haben fertige Tests deinen Code geprüft. Jetzt tauschst du die Rolle: Die API ist fertig, **du schreibst die Tests**. Jede Anfrage bekommt eine erwartete Antwort - genau das machen Integrationstests in echten Projekten auch, dort meist mit MockMvc ([[spring-konfig]]).\n\nOb deine Tests gut sind, zeigt ein Trick: Sie laufen zusätzlich gegen acht Fassungen der API, in die je ein Fehler eingebaut ist. Mindestens einer deiner Tests muss dabei rot werden. Bleibt alles grün, prüft niemand diese Regel.',
      en: 'So far ready-made tests have checked your code. Now you switch sides: the API is finished, **you write the tests**. Every request gets an expected answer - exactly what integration tests do in real projects, usually with MockMvc ([[spring-konfig]]).\n\nA trick shows whether your tests are any good: they also run against eight versions of the API, each with one bug built in. At least one of your tests has to turn red. If everything stays green, nobody checks that rule.',
    },
    anforderungen: {
      de: [
        'Alle deine Erwartungen stimmen mit der richtigen API überein',
        'Jede der acht fehlerhaften Fassungen fällt durch mindestens einen deiner Tests',
        'Teste Erfolge und Fehlerfälle: anlegen, ungültiger und doppelter Titel, Obergrenze (3 offene Todos), abhaken, filtern, unbekannte id, aufräumen',
      ],
      en: [
        'All your expectations agree with the correct API',
        'Every one of the eight faulty versions fails at least one of your tests',
        'Test successes and errors: creating, invalid and duplicate title, the limit (3 open todos), checking off, filtering, unknown id, clearing up',
      ],
    },
    start: STEP_7_START,
    solution: STEP_7,
    api: STEP_6,
    properties: STEP_6_PROPERTIES,
    variants: [
      { name: t('Anlegen antwortet mit 200 statt 201', 'Creating answers with 200 instead of 201'), code: withBug('@ResponseStatus(HttpStatus.CREATED)\n  TodoResponse create', 'TodoResponse create') },
      { name: t('Leere Titel werden angenommen', 'Blank titles are accepted'), code: withBug('@Valid @RequestBody', '@RequestBody') },
      { name: t('Doppelte Titel fallen nur bei gleicher Schreibweise auf', 'Duplicate titles are only noticed with the same spelling'), code: withBug('existsByTitleIgnoreCase(String title)', 'existsByTitle(String title)').replace('repository.existsByTitleIgnoreCase(', 'repository.existsByTitle(') },
      { name: t('Die Obergrenze greift ein Todo zu spät', 'The limit kicks in one todo too late'), code: withBug('>= maxOpen', '> maxOpen') },
      { name: t('Abhaken wird nicht gespeichert', 'Checking off is not saved'), code: withBug('return TodoResponse.from(repository.save(todo));\n  }\n\n  void delete', 'return TodoResponse.from(todo);\n  }\n\n  void delete') },
      { name: t('Der Filter ?done= wird ignoriert', 'The ?done= filter is ignored'), code: withBug('done == null ? repository.findAll() : repository.findByDone(done)', 'repository.findAll()') },
      { name: t('Unbekannte ids führen zu 500', 'Unknown ids lead to 500'), code: withBug('@ExceptionHandler(TodoNotFoundException.class)\n  ', '') },
      { name: t('Aufräumen löscht auch offene Todos', 'Clearing up also deletes open todos'), code: withBug('repository.deleteAll(repository.findByDone(true))', 'repository.deleteAll()') },
    ],
    hints: {
      de: [
        'Alle Anfragen laufen nacheinander gegen dieselbe API. Du kannst also erst anlegen, dann abhaken und danach mit `GET` nachsehen.',
        'Eine Antwort mit dem richtigen Inhalt beweist noch nicht, dass gespeichert wurde. Frag nach `PATCH …/toggle` noch einmal mit `GET /api/todos?done=true` nach.',
        'Für die Obergrenze brauchst du drei offene Todos und einen vierten Versuch mit `→ 409`.',
        'Aufräumen prüfst du nur richtig, wenn vorher ein erledigtes **und** ein offenes Todo da ist.',
      ],
      en: [
        'All requests run one after the other against the same API. So you can create first, then check off and look with `GET` afterwards.',
        'An answer with the right content does not prove that anything was saved. After `PATCH …/toggle`, ask again with `GET /api/todos?done=true`.',
        'For the limit you need three open todos and a fourth attempt with `→ 409`.',
        'Clearing up is only tested properly if there is a done **and** an open todo before.',
      ],
    },
  },
}
