import type { SpringTestSpec } from '../../../learning/jsSandbox'
import { http } from '../../../learning/source'
import type { SchrittInhalt } from '../../project/steps/types'
import { t } from '../../project/steps/types'
import { STEP_1, STEP_1_SETUP, STEP_1_START, STEP_2, STEP_2_START, STEP_3 } from '../code'

/** Tests of step 2 that must stay green when the list becomes a database. */
const CRUD_TESTS: SpringTestSpec[] = [
  {
    name: t('POST legt ein Todo an und antwortet mit 201', 'POST creates a todo and answers with 201'),
    http: http`
      POST /api/todos
      {"title": "Buy milk", "priority": "LOW"}
      → 201 {"id": 1, "title": "Buy milk", "priority": "LOW", "done": false}
    `,
  },
  {
    name: t('GET liefert alle Todos, höchste Priorität zuerst', 'GET returns all todos, highest priority first'),
    http: http`
      POST /api/todos
      {"title": "Buy milk", "priority": "LOW"}
      POST /api/todos
      {"title": "Learn Spring", "priority": "HIGH"}
      GET /api/todos
      → 200 [{"title": "Learn Spring"}, {"title": "Buy milk"}]
    `,
  },
  {
    name: t('PATCH …/toggle hakt ab - und beim zweiten Mal wieder aus', 'PATCH …/toggle checks off - and the second time unchecks'),
    http: http`
      POST /api/todos
      {"title": "Buy milk", "priority": "LOW"}
      PATCH /api/todos/1/toggle
      → 200 {"id": 1, "done": true}
      GET /api/todos
      → 200 [{"id": 1, "done": true}]
      PATCH /api/todos/1/toggle
      → 200 {"id": 1, "done": false}
    `,
  },
  {
    name: t('DELETE löscht ein Todo und antwortet mit 204', 'DELETE removes a todo and answers with 204'),
    http: http`
      POST /api/todos
      {"title": "Buy milk", "priority": "LOW"}
      DELETE /api/todos/1
      → 204
      GET /api/todos
      → 200 []
    `,
  },
  {
    name: t('DELETE /api/todos/done entfernt nur die erledigten', 'DELETE /api/todos/done removes only the done ones'),
    http: http`
      POST /api/todos
      {"title": "Buy milk", "priority": "LOW"}
      POST /api/todos
      {"title": "Call Ada", "priority": "NORMAL"}
      PATCH /api/todos/1/toggle
      DELETE /api/todos/done
      → 204
      GET /api/todos
      → 200 [{"id": 2}]
    `,
  },
]

/** Requests the editor sends after every start of steps 2 and 3. */
const REQUESTS = http`
  POST /api/todos
  {"title": "Buy milk", "priority": "LOW"}

  POST /api/todos
  {"title": "Learn Spring", "priority": "HIGH"}

  GET /api/todos
`

/** Steps 1-3: the model, the endpoints and the database. */
export const basicSteps: Record<string, SchrittInhalt> = {
  'api-1-modell': {
    mode: 'java',
    einleitung: {
      de: 'Die ToDo-App aus dem ersten Projekt speichert im Browser. Jetzt baust du das passende **Backend**: ein Programm auf dem Server, das die Todos für alle Geräte verwaltet.\n\nWie im ersten Projekt beginnst du mit der Logik, ohne Framework. `Todo` hält nur Daten, `TodoService` kennt die Regeln. Diese Trennung zahlt sich in Schritt 2 aus: Spring kommt außen dazu, die Logik bleibt, wie sie ist ([[java-klassen]], [[java-collections]]).',
      en: 'The todo app from the first project saves in the browser. Now you build the matching **backend**: a program on the server that manages the todos for all devices.\n\nAs in the first project you start with the logic, without a framework. `Todo` only holds data, `TodoService` knows the rules. This split pays off in step 2: Spring is added around it, the logic stays as it is ([[java-klassen]], [[java-collections]]).',
    },
    anforderungen: {
      de: [
        '`add` vergibt die ids 1, 2, 3 …, entfernt Leerzeichen am Rand des Titels und gibt das neue Todo zurück',
        '`findAll` liefert alle Todos, die höchste Priorität zuerst - bei gleicher Priorität in der Reihenfolge des Anlegens',
        '`toggle` schaltet `done` um; eine unbekannte id führt zu einer `IllegalArgumentException` mit dem Text „Todo 99 not found“',
        '`delete` entfernt ein Todo, `clearDone` alle erledigten',
        '`countOpen` zählt die offenen Todos',
      ],
      en: [
        '`add` assigns the ids 1, 2, 3 …, removes spaces around the title and returns the new todo',
        '`findAll` returns all todos, highest priority first - with equal priority in the order they were created',
        '`toggle` flips `done`; an unknown id leads to an `IllegalArgumentException` with the text “Todo 99 not found”',
        '`delete` removes one todo, `clearDone` all done ones',
        '`countOpen` counts the open todos',
      ],
    },
    start: STEP_1_START,
    solution: STEP_1,
    setup: STEP_1_SETUP,
    hints: {
      de: [
        '`new Todo(nextId++, title.trim(), priority)` - `nextId++` liefert die alte Zahl und erhöht danach.',
        'Enums haben eine Reihenfolge: `LOW` < `NORMAL` < `HIGH`. `Comparator.comparing(Todo::getPriority).reversed()` dreht sie um.',
        'Schreib eine private Methode `find(long id)`, die das Todo sucht oder die Exception wirft: `.findFirst().orElseThrow(() -> new IllegalArgumentException(…))`.',
        '`todos.removeIf(Todo::isDone)` entfernt alles, wofür die Bedingung stimmt.',
      ],
      en: [
        '`new Todo(nextId++, title.trim(), priority)` - `nextId++` returns the old number and increments afterwards.',
        'Enums have an order: `LOW` < `NORMAL` < `HIGH`. `Comparator.comparing(Todo::getPriority).reversed()` turns it around.',
        'Write a private method `find(long id)` that finds the todo or throws the exception: `.findFirst().orElseThrow(() -> new IllegalArgumentException(…))`.',
        '`todos.removeIf(Todo::isDone)` removes everything the condition holds for.',
      ],
    },
    tests: [
      { name: t('add vergibt ids und kürzt den Titel', 'add assigns ids and trims the title'), expression: 'Check.filled().add(" Tea ", Priority.LOW).getId() + new TodoService().add(" Tea ", Priority.LOW).getTitle()', expected: '5Tea' },
      { name: t('findAll: höchste Priorität zuerst', 'findAll: highest priority first'), expression: 'Check.titles(Check.filled())', expected: 'Learn Java;Read Effective Java;Call Ada;Buy milk;' },
      { name: t('toggle schaltet hin und zurück', 'toggle switches back and forth'), expression: 'Check.toggleTwice()', expected: true },
      { name: t('toggle mit unbekannter id wirft die Exception', 'toggle with an unknown id throws the exception'), expression: 'Check.unknown()', expected: 'Todo 99 not found' },
      { name: t('delete entfernt genau ein Todo', 'delete removes exactly one todo'), expression: 'Check.afterDelete()', expected: 'Learn Java;Read Effective Java;Call Ada;' },
      { name: t('clearDone entfernt die erledigten', 'clearDone removes the done ones'), expression: 'Check.afterClear()', expected: 'Read Effective Java;Buy milk;' },
      { name: t('countOpen zählt die offenen', 'countOpen counts the open ones'), expression: 'Check.open()', expected: 3 },
    ],
  },

  'api-2-rest': {
    mode: 'spring',
    einleitung: {
      de: 'Damit eine React-App die Todos nutzen kann, braucht die Logik eine Adresse im Netz. Spring Boot verbindet HTTP-Anfragen mit deinen Java-Methoden ([[spring-rest]]).\n\n`TodoService` ist der aus Schritt 1. Du machst ihn mit einer Annotation zur Bean und schreibst den Controller davor. Er übersetzt nur zwischen HTTP und Java - eigene Regeln hat er nicht.',
      en: 'For a React app to use the todos, the logic needs an address on the network. Spring Boot connects HTTP requests with your Java methods ([[spring-rest]]).\n\n`TodoService` is the one from step 1. You turn it into a bean with an annotation and write the controller in front of it. The controller only translates between HTTP and Java - it has no rules of its own.',
    },
    anforderungen: {
      de: [
        '`TodoService` ist eine Bean und kommt über den Konstruktor in den Controller',
        '`GET /api/todos` liefert alle Todos, `POST /api/todos` legt eins an (201)',
        '`PATCH /api/todos/{id}/toggle` schaltet um und antwortet mit dem Todo',
        '`DELETE /api/todos/{id}` und `DELETE /api/todos/done` antworten mit 204 und leerem Body',
      ],
      en: [
        '`TodoService` is a bean and gets into the controller through the constructor',
        '`GET /api/todos` returns all todos, `POST /api/todos` creates one (201)',
        '`PATCH /api/todos/{id}/toggle` flips it and answers with the todo',
        '`DELETE /api/todos/{id}` and `DELETE /api/todos/done` answer with 204 and an empty body',
      ],
    },
    start: STEP_2_START,
    solution: STEP_2,
    requests: REQUESTS,
    hints: {
      de: [
        'Über `TodoService` steht `@Service`, über dem Controller `@RestController` und `@RequestMapping("/api/todos")`.',
        'Status-Codes legst du mit `@ResponseStatus(HttpStatus.CREATED)` bzw. `HttpStatus.NO_CONTENT` fest.',
        '`Todo create(@RequestBody TodoRequest request)` bekommt das JSON als Objekt, `@PathVariable long id` die Zahl aus der Adresse.',
        '`/done` und `/{id}` dürfen nebeneinander stehen: Spring nimmt den Pfad, der genauer passt.',
      ],
      en: [
        'Put `@Service` above `TodoService`, and `@RestController` plus `@RequestMapping("/api/todos")` above the controller.',
        'Set status codes with `@ResponseStatus(HttpStatus.CREATED)` or `HttpStatus.NO_CONTENT`.',
        '`Todo create(@RequestBody TodoRequest request)` receives the JSON as an object, `@PathVariable long id` the number from the address.',
        '`/done` and `/{id}` can live side by side: Spring picks the path that matches more precisely.',
      ],
    },
    tests: [{ name: t('TodoService ist eine Bean', 'TodoService is a bean'), expression: 'context.containsBean("todoService")' }, ...CRUD_TESTS],
  },

  'api-3-datenbank': {
    mode: 'spring',
    einleitung: {
      de: 'Nach jedem Neustart sind alle Todos weg - sie liegen nur im Speicher. Jetzt kommen sie in eine Datenbank. Aus `Todo` wird eine **Entity**, aus der Liste ein **Repository** ([[spring-daten]]).\n\nAchte auf das Enum: Ohne weitere Angabe speichert JPA nur die Position (0, 1, 2). Fügst du später eine Priorität in der Mitte ein, bedeuten alle alten Zahlen plötzlich etwas anderes. `@Enumerated(EnumType.STRING)` speichert deshalb den Namen. Sortiert wird weiter in Java, denn alphabetisch käme `LOW` vor `NORMAL`, aber nach `HIGH`.',
      en: 'After every restart all todos are gone - they only live in memory. Now they move to a database. `Todo` becomes an **entity**, the list becomes a **repository** ([[spring-daten]]).\n\nMind the enum: by default JPA stores only the position (0, 1, 2). If you later insert a priority in the middle, all old numbers suddenly mean something else. That is why `@Enumerated(EnumType.STRING)` stores the name. Sorting stays in Java, because alphabetically `LOW` comes before `NORMAL` but after `HIGH`.',
    },
    anforderungen: {
      de: [
        '`Todo` ist eine Entity, die Datenbank vergibt die id',
        '`TodoRepository` erweitert `JpaRepository`, `TodoService` speichert nur noch darüber',
        '`GET /api/todos?done=true` liefert nur erledigte, `?done=false` nur offene Todos, ohne Angabe alle',
        'Alles aus Schritt 2 funktioniert weiter',
      ],
      en: [
        '`Todo` is an entity, the database assigns the id',
        '`TodoRepository` extends `JpaRepository`, `TodoService` stores only through it',
        '`GET /api/todos?done=true` returns only done, `?done=false` only open todos, without it all of them',
        'Everything from step 2 keeps working',
      ],
    },
    solution: STEP_3,
    requests: REQUESTS,
    properties: 'spring.jpa.show-sql=true',
    hints: {
      de: [
        'Eine Entity braucht `@Entity`, `@Id @GeneratedValue private Long id;` und einen Konstruktor ohne Parameter. `final` geht bei den Feldern nicht mehr, und die id fällt aus dem anderen Konstruktor heraus.',
        '`interface TodoRepository extends JpaRepository<Todo, Long> { List<Todo> findByDone(boolean done); }` - mehr ist es nicht.',
        '`@RequestParam(required = false) Boolean done` - mit großem B, damit „nicht angegeben“ als `null` ankommt.',
        'Nach `setDone(…)` das `repository.save(todo)` nicht vergessen. `clearDone` ist `repository.deleteAll(repository.findByDone(true))`.',
      ],
      en: [
        'An entity needs `@Entity`, `@Id @GeneratedValue private Long id;` and a constructor without parameters. The fields can no longer be `final`, and the id drops out of the other constructor.',
        '`interface TodoRepository extends JpaRepository<Todo, Long> { List<Todo> findByDone(boolean done); }` - that is all.',
        '`@RequestParam(required = false) Boolean done` - with a capital B, so “not given” arrives as `null`.',
        'Do not forget `repository.save(todo)` after `setDone(…)`. `clearDone` is `repository.deleteAll(repository.findByDone(true))`.',
      ],
    },
    tests: [
      {
        name: t('Die Todos liegen im Repository', 'The todos are in the repository'),
        http: http`
          POST /api/todos
          {"title": "Buy milk", "priority": "LOW"}
          POST /api/todos
          {"title": "Call Ada", "priority": "NORMAL"}
        `,
        expression: 'context.getBean(TodoRepository.class).count()',
        expected: 2,
      },
      {
        name: t('?done=true und ?done=false filtern', '?done=true and ?done=false filter'),
        http: http`
          POST /api/todos
          {"title": "Buy milk", "priority": "LOW"}
          POST /api/todos
          {"title": "Call Ada", "priority": "NORMAL"}
          PATCH /api/todos/1/toggle
          GET /api/todos?done=true
          → 200 [{"id": 1}]
          GET /api/todos?done=false
          → 200 [{"id": 2}]
        `,
      },
      ...CRUD_TESTS,
    ],
  },
}
