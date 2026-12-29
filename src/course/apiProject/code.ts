import { http, java, properties, yaml } from '../../learning/source'

/**
 * The code blocks of the todo API. A step's solution is put together from them, so a class that stays
 * the same is written only once. File order: application, data, repository, service, controller, rest.
 */

const file = (...blocks: string[]) => blocks.join('\n\n')

// ---------------------------------------------------------------------------
// Step 1: plain Java
// ---------------------------------------------------------------------------

const PRIORITY = java`
  enum Priority { LOW, NORMAL, HIGH }
`

const TODO_PLAIN = java`
  class Todo {
    private final long id;
    private final String title;
    private final Priority priority;
    private boolean done;

    Todo(long id, String title, Priority priority) {
      this.id = id;
      this.title = title;
      this.priority = priority;
    }

    public long getId() { return id; }
    public String getTitle() { return title; }
    public Priority getPriority() { return priority; }
    public boolean isDone() { return done; }
    public void setDone(boolean done) { this.done = done; }
  }
`

const MAIN = java`
  public class Main {
    public static void main(String[] args) {
      TodoService service = new TodoService();
      service.add("Buy milk", Priority.LOW);
      service.add("Learn Java", Priority.HIGH);
      service.toggle(1);

      for (Todo todo : service.findAll()) {
        System.out.println(todo.getId() + " " + todo.getTitle() + " " + todo.isDone());
      }
      System.out.println(service.countOpen() + " open");
    }
  }
`

export const STEP_1_START = file(
  'import java.util.*;',
  MAIN,
  PRIORITY,
  TODO_PLAIN,
  java`
    class TodoService {
      private final List<Todo> todos = new ArrayList<>();
      private long nextId = 1;

      // TODO: create a todo with the next id and the trimmed title, store it and return it
      Todo add(String title, Priority priority) {
        return null;
      }

      // TODO: all todos, highest priority first
      List<Todo> findAll() {
        return new ArrayList<>();
      }

      // TODO: flip done and return the todo - unknown id: IllegalArgumentException "Todo 99 not found"
      Todo toggle(long id) {
        return null;
      }

      // TODO: remove the todo with this id
      void delete(long id) {
      }

      // TODO: remove all done todos
      void clearDone() {
      }

      // TODO: how many todos are not done yet?
      long countOpen() {
        return 0;
      }
    }
  `,
)

const SERVICE_IN_MEMORY = java`
  class TodoService {
    private final List<Todo> todos = new ArrayList<>();
    private long nextId = 1;

    Todo add(String title, Priority priority) {
      Todo todo = new Todo(nextId++, title.trim(), priority);
      todos.add(todo);
      return todo;
    }

    List<Todo> findAll() {
      return todos.stream()
          .sorted(Comparator.comparing(Todo::getPriority).reversed())
          .toList();
    }

    Todo toggle(long id) {
      Todo todo = find(id);
      todo.setDone(!todo.isDone());
      return todo;
    }

    void delete(long id) {
      todos.removeIf(todo -> todo.getId() == id);
    }

    void clearDone() {
      todos.removeIf(Todo::isDone);
    }

    long countOpen() {
      return todos.stream().filter(todo -> !todo.isDone()).count();
    }

    private Todo find(long id) {
      return todos.stream()
          .filter(todo -> todo.getId() == id)
          .findFirst()
          .orElseThrow(() -> new IllegalArgumentException("Todo " + id + " not found"));
    }
  }
`

export const STEP_1 = file('import java.util.*;', MAIN, PRIORITY, TODO_PLAIN, SERVICE_IN_MEMORY)

/** Hidden helpers for the tests of step 1. */
export const STEP_1_SETUP = java`
  class Check {
    static TodoService filled() {
      TodoService service = new TodoService();
      service.add("Buy milk", Priority.LOW);
      service.add("  Learn Java ", Priority.HIGH);
      service.add("Call Ada", Priority.NORMAL);
      service.add("Read Effective Java", Priority.HIGH);
      return service;
    }
    static String titles(TodoService service) {
      String text = "";
      for (Todo todo : service.findAll()) text += todo.getTitle() + ";";
      return text;
    }
    static boolean toggleTwice() {
      TodoService service = filled();
      boolean first = service.toggle(2).isDone();
      boolean second = service.toggle(2).isDone();
      return first && !second;
    }
    static String unknown() {
      try {
        filled().toggle(99);
        return "no exception";
      } catch (IllegalArgumentException e) {
        return e.getMessage();
      }
    }
    static String afterDelete() {
      TodoService service = filled();
      service.delete(1);
      return titles(service);
    }
    static String afterClear() {
      TodoService service = filled();
      service.toggle(2);
      service.toggle(3);
      service.clearDone();
      return titles(service);
    }
    static long open() {
      TodoService service = filled();
      service.toggle(1);
      return service.countOpen();
    }
  }
`

// ---------------------------------------------------------------------------
// Step 2: endpoints
// ---------------------------------------------------------------------------

export const APP = java`
  @SpringBootApplication
  public class TodoApplication {
    public static void main(String[] args) {
      SpringApplication.run(TodoApplication.class, args);
    }
  }
`

export const STEP_2_START = file(
  APP,
  PRIORITY,
  TODO_PLAIN,
  '// TODO: make this class a bean',
  SERVICE_IN_MEMORY,
  java`
    record TodoRequest(String title, Priority priority) {}

    // TODO: make this class a REST controller for /api/todos and let Spring pass in the TodoService
    class TodoController {
      // TODO: GET    /api/todos              all todos
      // TODO: POST   /api/todos              create one - 201
      // TODO: PATCH  /api/todos/{id}/toggle  flip done
      // TODO: DELETE /api/todos/{id}         204
      // TODO: DELETE /api/todos/done         remove all done todos - 204
    }
  `,
).replace('// TODO: make this class a bean\n\n', '// TODO: make this class a bean\n')

export const STEP_2 = file(
  APP,
  PRIORITY,
  TODO_PLAIN,
  '@Service\n' + SERVICE_IN_MEMORY,
  java`
    record TodoRequest(String title, Priority priority) {}

    @RestController
    @RequestMapping("/api/todos")
    class TodoController {
      private final TodoService service;

      TodoController(TodoService service) {
        this.service = service;
      }

      @GetMapping
      List<Todo> all() {
        return service.findAll();
      }

      @PostMapping
      @ResponseStatus(HttpStatus.CREATED)
      Todo create(@RequestBody TodoRequest request) {
        return service.add(request.title(), request.priority());
      }

      @PatchMapping("/{id}/toggle")
      Todo toggle(@PathVariable long id) {
        return service.toggle(id);
      }

      @DeleteMapping("/{id}")
      @ResponseStatus(HttpStatus.NO_CONTENT)
      void delete(@PathVariable long id) {
        service.delete(id);
      }

      @DeleteMapping("/done")
      @ResponseStatus(HttpStatus.NO_CONTENT)
      void clearDone() {
        service.clearDone();
      }
    }
  `,
)

// ---------------------------------------------------------------------------
// Step 3: database
// ---------------------------------------------------------------------------

const TODO_ENTITY = java`
  @Entity
  class Todo {
    @Id
    @GeneratedValue
    private Long id;
    private String title;
    @Enumerated(EnumType.STRING)        // stores "HIGH" instead of 2
    private Priority priority;
    private boolean done;

    protected Todo() {}                 // JPA needs a constructor without parameters

    Todo(String title, Priority priority) {
      this.title = title;
      this.priority = priority;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public Priority getPriority() { return priority; }
    public boolean isDone() { return done; }
    public void setDone(boolean done) { this.done = done; }
  }
`

export const STEP_3 = file(
  APP,
  PRIORITY,
  TODO_ENTITY,
  java`
    interface TodoRepository extends JpaRepository<Todo, Long> {
      List<Todo> findByDone(boolean done);
    }

    @Service
    class TodoService {
      private final TodoRepository repository;

      TodoService(TodoRepository repository) {
        this.repository = repository;
      }

      Todo add(String title, Priority priority) {
        return repository.save(new Todo(title.trim(), priority));
      }

      List<Todo> find(Boolean done) {
        List<Todo> todos = done == null ? repository.findAll() : repository.findByDone(done);
        return todos.stream()
            .sorted(Comparator.comparing(Todo::getPriority).reversed())
            .toList();
      }

      Todo toggle(Long id) {
        Todo todo = repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Todo " + id + " not found"));
        todo.setDone(!todo.isDone());
        return repository.save(todo);
      }

      void delete(Long id) {
        repository.deleteById(id);
      }

      void clearDone() {
        repository.deleteAll(repository.findByDone(true));
      }
    }

    record TodoRequest(String title, Priority priority) {}

    @RestController
    @RequestMapping("/api/todos")
    class TodoController {
      private final TodoService service;

      TodoController(TodoService service) {
        this.service = service;
      }

      @GetMapping
      List<Todo> all(@RequestParam(required = false) Boolean done) {
        return service.find(done);
      }

      @PostMapping
      @ResponseStatus(HttpStatus.CREATED)
      Todo create(@RequestBody TodoRequest request) {
        return service.add(request.title(), request.priority());
      }

      @PatchMapping("/{id}/toggle")
      Todo toggle(@PathVariable Long id) {
        return service.toggle(id);
      }

      @DeleteMapping("/{id}")
      @ResponseStatus(HttpStatus.NO_CONTENT)
      void delete(@PathVariable Long id) {
        service.delete(id);
      }

      @DeleteMapping("/done")
      @ResponseStatus(HttpStatus.NO_CONTENT)
      void clearDone() {
        service.clearDone();
      }
    }
  `,
)

// ---------------------------------------------------------------------------
// Step 4: request and response types
// ---------------------------------------------------------------------------

const DTOS = java`
  record TodoRequest(@NotBlank @Size(max = 80) String title, Priority priority) {}

  record TodoResponse(Long id, String title, Priority priority, boolean done) {
    static TodoResponse from(Todo todo) {
      return new TodoResponse(todo.getId(), todo.getTitle(), todo.getPriority(), todo.isDone());
    }
  }
`

const CONTROLLER = java`
  @RestController
  @RequestMapping("/api/todos")
  class TodoController {
    private final TodoService service;

    TodoController(TodoService service) {
      this.service = service;
    }

    @GetMapping
    List<TodoResponse> all(@RequestParam(required = false) Boolean done) {
      return service.find(done);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    TodoResponse create(@Valid @RequestBody TodoRequest request) {
      return service.create(request);
    }

    @PatchMapping("/{id}/toggle")
    TodoResponse toggle(@PathVariable Long id) {
      return service.toggle(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@PathVariable Long id) {
      service.delete(id);
    }

    @DeleteMapping("/done")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void clearDone() {
      service.clearDone();
    }
  }
`

export const STEP_4 = file(
  APP,
  PRIORITY,
  TODO_ENTITY,
  java`
    interface TodoRepository extends JpaRepository<Todo, Long> {
      List<Todo> findByDone(boolean done);
    }
  `,
  DTOS,
  java`
    @Service
    class TodoService {
      private final TodoRepository repository;

      TodoService(TodoRepository repository) {
        this.repository = repository;
      }

      TodoResponse create(TodoRequest request) {
        Priority priority = request.priority() == null ? Priority.NORMAL : request.priority();
        Todo todo = new Todo(request.title().trim(), priority);
        return TodoResponse.from(repository.save(todo));
      }

      List<TodoResponse> find(Boolean done) {
        List<Todo> todos = done == null ? repository.findAll() : repository.findByDone(done);
        return todos.stream()
            .sorted(Comparator.comparing(Todo::getPriority).reversed())
            .map(TodoResponse::from)
            .toList();
      }

      TodoResponse toggle(Long id) {
        Todo todo = repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Todo " + id + " not found"));
        todo.setDone(!todo.isDone());
        return TodoResponse.from(repository.save(todo));
      }

      void delete(Long id) {
        repository.deleteById(id);
      }

      void clearDone() {
        repository.deleteAll(repository.findByDone(true));
      }
    }
  `,
  CONTROLLER,
)

// ---------------------------------------------------------------------------
// Step 5: errors
// ---------------------------------------------------------------------------

const REPOSITORY_5 = java`
  interface TodoRepository extends JpaRepository<Todo, Long> {
    List<Todo> findByDone(boolean done);
    boolean existsByTitleIgnoreCase(String title);
  }
`

const FIND_TO_END = java`
  class X {
    List<TodoResponse> find(Boolean done) {
      List<Todo> todos = done == null ? repository.findAll() : repository.findByDone(done);
      return todos.stream()
          .sorted(Comparator.comparing(Todo::getPriority).reversed())
          .map(TodoResponse::from)
          .toList();
    }

    TodoResponse toggle(Long id) {
      Todo todo = load(id);
      todo.setDone(!todo.isDone());
      return TodoResponse.from(repository.save(todo));
    }

    void delete(Long id) {
      repository.delete(load(id));
    }

    void clearDone() {
      repository.deleteAll(repository.findByDone(true));
    }

    private Todo load(Long id) {
      return repository.findById(id).orElseThrow(() -> new TodoNotFoundException(id));
    }
  }
`.replace(/^class X \{\n/, '')

export const STEP_5 = file(
  APP,
  PRIORITY,
  TODO_ENTITY,
  REPOSITORY_5,
  DTOS,
  java`
    class TodoNotFoundException extends RuntimeException {
      TodoNotFoundException(Long id) { super("Todo " + id + " not found"); }
    }

    class DuplicateTitleException extends RuntimeException {
      DuplicateTitleException(String title) { super(title + " already exists"); }
    }

    @RestControllerAdvice
    class ApiErrors {
      @ExceptionHandler(TodoNotFoundException.class)
      ProblemDetail notFound(TodoNotFoundException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
      }

      @ExceptionHandler(DuplicateTitleException.class)
      ProblemDetail duplicate(DuplicateTitleException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, e.getMessage());
      }
    }
  `,
  java`
    @Service
    class TodoService {
      private final TodoRepository repository;

      TodoService(TodoRepository repository) {
        this.repository = repository;
      }

      TodoResponse create(TodoRequest request) {
        String title = request.title().trim();
        if (repository.existsByTitleIgnoreCase(title)) throw new DuplicateTitleException(title);
        Priority priority = request.priority() == null ? Priority.NORMAL : request.priority();
        return TodoResponse.from(repository.save(new Todo(title, priority)));
      }
  ` + '\n\n' + FIND_TO_END,
  CONTROLLER,
)

// ---------------------------------------------------------------------------
// Step 6: configuration
// ---------------------------------------------------------------------------

export const STEP_6_PROPERTIES = properties`
  # How many todos may be open at the same time?
  todo.max-open=3

  # Remove the # to start with the profile "dev"
  # spring.profiles.active=dev
`

export const STEP_6 = file(
  APP,
  PRIORITY,
  TODO_ENTITY,
  java`
    interface TodoRepository extends JpaRepository<Todo, Long> {
      List<Todo> findByDone(boolean done);
      boolean existsByTitleIgnoreCase(String title);
      long countByDone(boolean done);
    }

    // Sample data for development - in every other profile the list starts empty.
    @Configuration
    @Profile("dev")
    class SampleData {
      @Bean
      CommandLineRunner fill(TodoRepository repository) {
        return args -> {
          repository.save(new Todo("Try out the API", Priority.HIGH));
          repository.save(new Todo("Write tests", Priority.NORMAL));
        };
      }
    }
  `,
  DTOS,
  java`
    class TodoNotFoundException extends RuntimeException {
      TodoNotFoundException(Long id) { super("Todo " + id + " not found"); }
    }

    class DuplicateTitleException extends RuntimeException {
      DuplicateTitleException(String title) { super(title + " already exists"); }
    }

    class TooManyTodosException extends RuntimeException {
      TooManyTodosException(int max) { super("At most " + max + " open todos"); }
    }

    @RestControllerAdvice
    class ApiErrors {
      @ExceptionHandler(TodoNotFoundException.class)
      ProblemDetail notFound(TodoNotFoundException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
      }

      @ExceptionHandler(DuplicateTitleException.class)
      ProblemDetail duplicate(DuplicateTitleException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, e.getMessage());
      }

      @ExceptionHandler(TooManyTodosException.class)
      ProblemDetail tooMany(TooManyTodosException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, e.getMessage());
      }
    }
  `,
  java`
    @Service
    class TodoService {
      private final TodoRepository repository;
      private final int maxOpen;

      TodoService(TodoRepository repository, @Value("\${todo.max-open:20}") int maxOpen) {
        this.repository = repository;
        this.maxOpen = maxOpen;
      }

      TodoResponse create(TodoRequest request) {
        String title = request.title().trim();
        if (repository.existsByTitleIgnoreCase(title)) throw new DuplicateTitleException(title);
        if (repository.countByDone(false) >= maxOpen) throw new TooManyTodosException(maxOpen);
        Priority priority = request.priority() == null ? Priority.NORMAL : request.priority();
        return TodoResponse.from(repository.save(new Todo(title, priority)));
      }
  ` + '\n\n' + FIND_TO_END,
  CONTROLLER,
)

// ---------------------------------------------------------------------------
// Step 7: tests
// ---------------------------------------------------------------------------

export const STEP_7_START = http`
  # One request, then the expected answer after the arrow: status and (part of) the JSON.
  # All requests run one after the other against the same freshly started API.

  POST /api/todos
  {"title": "Buy milk", "priority": "HIGH"}
  → 201 {"id": 1, "title": "Buy milk"}

  # TODO: the other rules - and what happens when something goes wrong?
`

export const STEP_7 = http`
  # Creating
  POST /api/todos
  {"title": "Buy milk", "priority": "LOW"}
  → 201 {"id": 1, "title": "Buy milk", "priority": "LOW", "done": false}

  POST /api/todos
  {"title": "Learn Spring", "priority": "HIGH"}
  → 201 {"id": 2}

  # Invalid and duplicate titles
  POST /api/todos
  {"title": "   "}
  → 400

  POST /api/todos
  {"title": "buy MILK"}
  → 409 {"detail": "buy MILK already exists"}

  # Highest priority first
  GET /api/todos
  → 200 [{"title": "Learn Spring"}, {"title": "Buy milk"}]

  # The limit: three open todos are fine, the fourth is not
  POST /api/todos
  {"title": "Call Ada"}
  → 201 {"priority": "NORMAL"}

  POST /api/todos
  {"title": "One too many"}
  → 409 {"detail": "At most 3 open todos"}

  # Checking off - and is it really saved?
  PATCH /api/todos/1/toggle
  → 200 {"id": 1, "done": true}

  GET /api/todos?done=true
  → 200 [{"id": 1, "done": true}]

  GET /api/todos?done=false
  → 200 [{"id": 2}, {"id": 3}]

  # Unknown ids
  PATCH /api/todos/99/toggle
  → 404 {"detail": "Todo 99 not found"}

  DELETE /api/todos/99
  → 404

  # Clearing up removes only what is done
  DELETE /api/todos/done
  → 204

  GET /api/todos
  → 200 [{"id": 2}, {"id": 3}]
`

/** The API with one bug built in. Throws if the text is gone - a "bug" that changes nothing would never be found. */
export function withBug(from: string, to: string): string {
  if (STEP_6.split(from).length !== 2) throw new Error(`apiProject/code.ts: expected exactly one "${from}"`)
  return STEP_6.replace(from, () => to)
}

// ---------------------------------------------------------------------------
// Step 8: compose
// ---------------------------------------------------------------------------

export const STEP_8_START = yaml`
  services:
    # TODO: database with name, user, password, volume and healthcheck
    db:
      image: postgres:17

    # TODO: api - built from ./todo-api, waits for a healthy database

    # TODO: web - built from ./todo-web, the only service with a port on your machine

  # TODO: volumes
`

export const STEP_8 = yaml`
  services:
    db:
      image: postgres:17
      environment:
        POSTGRES_DB: todo
        POSTGRES_USER: todo
        POSTGRES_PASSWORD: \${DB_PASSWORD}
      volumes:
        - db-data:/var/lib/postgresql/data
      healthcheck:
        test: ["CMD-SHELL", "pg_isready -U todo"]
        interval: 5s
        retries: 5

    api:
      build: ./todo-api
      environment:
        SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/todo
        SPRING_DATASOURCE_USERNAME: todo
        SPRING_DATASOURCE_PASSWORD: \${DB_PASSWORD}
        TODO_MAXOPEN: 50
      depends_on:
        db:
          condition: service_healthy

    web:
      build: ./todo-web
      ports:
        - "8080:80"
      depends_on:
        - api

  volumes:
    db-data:
`

// ---------------------------------------------------------------------------
// Step 9: challenge
// ---------------------------------------------------------------------------

export const STEP_9_PROPERTIES = properties`
  # The most that may be spent in total, in cents (1000.00 = 100000)
  expenses.limit-cents=100000
  spring.jpa.show-sql=true
`

export const STEP_9_START = java`
  @SpringBootApplication
  public class ExpensesApplication {
    public static void main(String[] args) {
      SpringApplication.run(ExpensesApplication.class, args);
    }
  }

  // Your API: entity, repository, request types, service, controller, errors.
  // Start small - one endpoint, one green test, then the next one.
`

export const STEP_9 = java`
  @SpringBootApplication
  public class ExpensesApplication {
    public static void main(String[] args) {
      SpringApplication.run(ExpensesApplication.class, args);
    }
  }

  enum Category { FOOD, HOME, TRAVEL, OTHER }

  @Entity
  class Expense {
    @Id
    @GeneratedValue
    private Long id;
    private String title;
    private int amountCents;
    @Enumerated(EnumType.STRING)
    private Category category;

    protected Expense() {}

    Expense(String title, int amountCents, Category category) {
      update(title, amountCents, category);
    }

    void update(String title, int amountCents, Category category) {
      this.title = title;
      this.amountCents = amountCents;
      this.category = category;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public int getAmountCents() { return amountCents; }
    public Category getCategory() { return category; }
  }

  interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findAllByOrderByIdDesc();
    List<Expense> findByCategoryOrderByIdDesc(Category category);
  }

  record ExpenseRequest(@NotBlank @Size(max = 60) String title, @Min(1) int amountCents, @NotNull Category category) {}

  record ExpenseResponse(Long id, String title, int amountCents, Category category) {
    static ExpenseResponse from(Expense e) {
      return new ExpenseResponse(e.getId(), e.getTitle(), e.getAmountCents(), e.getCategory());
    }
  }

  record Summary(long totalCents, Map<Category, Integer> byCategory) {}

  class ExpenseNotFoundException extends RuntimeException {
    ExpenseNotFoundException(Long id) { super("Expense " + id + " not found"); }
  }

  class LimitExceededException extends RuntimeException {
    LimitExceededException(int limit) { super("Limit of " + limit + " cents exceeded"); }
  }

  @RestControllerAdvice
  class ApiErrors {
    @ExceptionHandler(ExpenseNotFoundException.class)
    ProblemDetail notFound(ExpenseNotFoundException e) {
      return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(LimitExceededException.class)
    ProblemDetail limit(LimitExceededException e) {
      return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, e.getMessage());
    }
  }

  @Service
  class ExpenseService {
    private final ExpenseRepository repository;
    private final int limit;

    ExpenseService(ExpenseRepository repository, @Value("\${expenses.limit-cents:100000}") int limit) {
      this.repository = repository;
      this.limit = limit;
    }

    List<ExpenseResponse> find(Category category) {
      List<Expense> expenses = category == null
          ? repository.findAllByOrderByIdDesc()
          : repository.findByCategoryOrderByIdDesc(category);
      return expenses.stream().map(ExpenseResponse::from).toList();
    }

    ExpenseResponse one(Long id) {
      return ExpenseResponse.from(load(id));
    }

    ExpenseResponse create(ExpenseRequest request) {
      if (summary().totalCents() + request.amountCents() > limit) throw new LimitExceededException(limit);
      Expense expense = new Expense(request.title().trim(), request.amountCents(), request.category());
      return ExpenseResponse.from(repository.save(expense));
    }

    ExpenseResponse replace(Long id, ExpenseRequest request) {
      Expense expense = load(id);
      expense.update(request.title().trim(), request.amountCents(), request.category());
      return ExpenseResponse.from(repository.save(expense));
    }

    void delete(Long id) {
      repository.delete(load(id));
    }

    Summary summary() {
      long total = 0;
      Map<Category, Integer> byCategory = new TreeMap<>();
      for (Expense expense : repository.findAll()) {
        total += expense.getAmountCents();
        byCategory.merge(expense.getCategory(), expense.getAmountCents(), Integer::sum);
      }
      return new Summary(total, byCategory);
    }

    private Expense load(Long id) {
      return repository.findById(id).orElseThrow(() -> new ExpenseNotFoundException(id));
    }
  }

  @RestController
  @RequestMapping("/api/expenses")
  class ExpenseController {
    private final ExpenseService service;

    ExpenseController(ExpenseService service) {
      this.service = service;
    }

    @GetMapping
    List<ExpenseResponse> all(@RequestParam(required = false) Category category) {
      return service.find(category);
    }

    @GetMapping("/summary")
    Summary summary() {
      return service.summary();
    }

    @GetMapping("/{id}")
    ExpenseResponse one(@PathVariable Long id) {
      return service.one(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    ExpenseResponse create(@Valid @RequestBody ExpenseRequest request) {
      return service.create(request);
    }

    @PutMapping("/{id}")
    ExpenseResponse replace(@PathVariable Long id, @Valid @RequestBody ExpenseRequest request) {
      return service.replace(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@PathVariable Long id) {
      service.delete(id);
    }
  }
`
