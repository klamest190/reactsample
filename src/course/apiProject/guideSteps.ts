import type { Zweisprachig } from '../../i18n/LanguageContext'
import { docker, http, java, js, properties } from '../../learning/source'
import { t } from '../project/steps/types'

/**
 * From the browser to the own computer: the finished todo API with real Spring Boot, PostgreSQL and
 * Docker. Shown on the overview page of the project (LocalGuide.tsx). Texts use the mini syntax of
 * learning/Text.tsx, the code is English as everywhere.
 */
export type GuideStep = { title: Zweisprachig; text: Zweisprachig; code?: { title: string; code: string }[] }

export const localGuide: GuideStep[] = [
  {
    title: t('Werkzeuge installieren', 'Install the tools'),
    text: t(
      'Du brauchst ein **JDK** (Version 21 oder neuer), **Docker Desktop** und einen Editor mit Java-Unterstützung, zum Beispiel IntelliJ IDEA oder VS Code mit dem „Extension Pack for Java“. Maven musst du nicht installieren, das Projekt bringt es mit.',
      'You need a **JDK** (version 21 or newer), **Docker Desktop** and an editor with Java support, for example IntelliJ IDEA or VS Code with the “Extension Pack for Java”. You do not have to install Maven, the project brings it along.',
    ),
    code: [{ title: 'Terminal', code: js`
      java -version
      docker --version
    ` }],
  },
  {
    title: t('Projekt erzeugen', 'Generate the project'),
    text: t(
      'Öffne start.spring.io und wähle Maven, Java und die vorgeschlagene Spring-Boot-Version. Name: `todo-api`, Paket: `com.example.todo`. Als Abhängigkeiten nimmst du **Spring Web**, **Spring Data JPA**, **Validation** und **PostgreSQL Driver**. Entpacke die ZIP-Datei in einen Ordner `todo`. Die mitgelieferten Klassen `TodoApiApplication` und `TodoApiApplicationTests` löschst du - deine Startklasse heißt `TodoApplication`, und zwei davon vertragen sich nicht.',
      'Open start.spring.io and choose Maven, Java and the suggested Spring Boot version. Name: `todo-api`, package: `com.example.todo`. As dependencies take **Spring Web**, **Spring Data JPA**, **Validation** and **PostgreSQL Driver**. Unpack the ZIP file into a folder `todo`. Delete the generated classes `TodoApiApplication` and `TodoApiApplicationTests` - your main class is called `TodoApplication`, and two of them do not get along.',
    ),
  },
  {
    title: t('Code übernehmen', 'Bring in your code'),
    text: t(
      'Nimm deine Lösung aus [[api-6-konfig]]. In echten Projekten bekommt jede Klasse eine eigene Datei, und ganz oben steht das Paket. Die Imports fehlen im Kurs-Editor - in der IDE setzt du den Cursor auf den roten Namen und drückst Alt+Enter (VS Code: Strg+Punkt). Bei mehreren Vorschlägen sind für Entities die aus `jakarta.persistence` richtig, für `@NotBlank` und `@Size` die aus `jakarta.validation`.',
      'Take your solution from [[api-6-konfig]]. In real projects every class gets its own file, with the package at the very top. The course editor leaves out the imports - in the IDE put the cursor on the red name and press Alt+Enter (VS Code: Ctrl+period). If there are several suggestions, take those from `jakarta.persistence` for entities and those from `jakarta.validation` for `@NotBlank` and `@Size`.',
    ),
    code: [{ title: 'todo/', code: js`
      todo/
      ├── compose.yaml            ← step 8
      ├── .env                    ← DB_PASSWORD=..., NOT in Git
      ├── todo-api/
      │   ├── Dockerfile
      │   ├── pom.xml
      │   └── src/
      │       ├── main/java/com/example/todo/
      │       │   ├── TodoApplication.java
      │       │   ├── Todo.java, Priority.java, TodoRepository.java
      │       │   ├── TodoRequest.java, TodoResponse.java
      │       │   ├── TodoService.java, TodoController.java
      │       │   └── ApiErrors.java, SampleData.java, ...Exception.java
      │       ├── main/resources/application.properties
      │       └── test/java/com/example/todo/TodoApiTest.java
      └── todo-web/               ← the React app from part 6
    ` }],
  },
  {
    title: t('Datenbank starten und verbinden', 'Start and connect the database'),
    text: t(
      'Zum Entwickeln läuft nur die Datenbank in Docker, die API startest du direkt. `ddl-auto=update` legt die Tabelle passend zur Entity an. Das ist bequem beim Entwickeln - auf einem echten Server verwaltet man das Schema mit einem Werkzeug wie Flyway.',
      'During development only the database runs in Docker, you start the API directly. `ddl-auto=update` creates the table to match the entity. That is convenient during development - on a real server the schema is managed with a tool like Flyway.',
    ),
    code: [
      { title: 'Terminal', code: 'docker run -d --name todo-db -p 5432:5432 -e POSTGRES_DB=todo -e POSTGRES_USER=todo -e POSTGRES_PASSWORD=secret postgres:17' },
      { title: 'application.properties', code: properties`
        spring.datasource.url=jdbc:postgresql://localhost:5432/todo
        spring.datasource.username=todo
        spring.datasource.password=\${DB_PASSWORD:secret}
        spring.jpa.hibernate.ddl-auto=update
        todo.max-open=20
      ` },
    ],
  },
  {
    title: t('Starten und ausprobieren', 'Start and try it out'),
    text: t(
      'Der erste Start dauert, weil Maven alles herunterlädt. Danach schickst du deine Anfragen aus [[api-7-tests]]: IntelliJ und VS Code (mit der Erweiterung „REST Client“) führen `.http`-Dateien aus. Die Adresse steht dort ganz, und zwischen zwei Anfragen kommt eine Zeile mit `###`. Die Pfeile mit den Erwartungen gibt es nur im Kurs.',
      'The first start takes a while because Maven downloads everything. Then send your requests from [[api-7-tests]]: IntelliJ and VS Code (with the extension “REST Client”) run `.http` files. There you write the full address, and a line with `###` goes between two requests. The arrows with expectations only exist in this course.',
    ),
    code: [
      { title: 'Terminal', code: js`
        ./mvnw spring-boot:run          # macOS, Linux
        .\mvnw.cmd spring-boot:run      # Windows
      ` },
      { title: 'todos.http', code: http`
        POST http://localhost:8080/api/todos
        Content-Type: application/json

        {"title": "Buy milk", "priority": "HIGH"}

        ###
        GET http://localhost:8080/api/todos
      ` },
    ],
  },
  {
    title: t('Tests in Java', 'Tests in Java'),
    text: t(
      'Aus deinen Anfragen werden Tests mit **MockMvc** ([[spring-konfig]]). `@Transactional` macht nach jedem Test alles rückgängig, die Tests stören sich also nicht. Die Datenbank muss dabei laufen. `./mvnw test` startet alle Tests.',
      'Your requests become tests with **MockMvc** ([[spring-konfig]]). `@Transactional` undoes everything after each test, so the tests do not get in each other’s way. The database has to be running. `./mvnw test` runs all tests.',
    ),
    code: [{ title: 'TodoApiTest.java', code: java`
      @SpringBootTest
      @AutoConfigureMockMvc
      @Transactional
      class TodoApiTest {
        @Autowired MockMvc mvc;

        @Test
        void rejectsBlankTitles() throws Exception {
          mvc.perform(post("/api/todos")
                  .contentType(MediaType.APPLICATION_JSON)
                  .content("{\"title\": \"  \"}"))
              .andExpect(status().isBadRequest());
        }

        @Test
        void explainsUnknownIds() throws Exception {
          mvc.perform(patch("/api/todos/999999/toggle"))
              .andExpect(status().isNotFound())
              .andExpect(jsonPath("$.detail").value("Todo 999999 not found"));
        }
      }
    ` }],
  },
  {
    title: t('Alles in Containern', 'Everything in containers'),
    text: t(
      'Die ToDo-App aus dem ersten Projekt speichert noch im Browser - wie sie stattdessen deine API aufruft, zeigt [[spring-react]]. Die beiden Dockerfiles stehen in [[docker-dockerfile]], die `compose.yaml` hast du in [[api-8-compose]] geschrieben. Neu ist nur die `nginx.conf`: Sie reicht Anfragen an `/api` weiter. Stoppe vorher die Datenbank aus Schritt 4 (`docker stop todo-db`) und lege in der `.env` ein eigenes Passwort fest. Danach öffnest du http://localhost:8080.',
      'The todo app from the first project still saves in the browser - [[spring-react]] shows how it calls your API instead. Both Dockerfiles are in [[docker-dockerfile]], you wrote the `compose.yaml` in [[api-8-compose]]. The only new thing is the `nginx.conf`: it passes on requests to `/api`. Stop the database from step 4 first (`docker stop todo-db`) and set your own password in `.env`. Then open http://localhost:8080.',
    ),
    code: [
      { title: 'todo-web/nginx.conf', code: docker`
        server {
          listen 80;
          root /usr/share/nginx/html;

          location /api/ {
            proxy_pass http://api:8080;
          }
          location / {
            try_files $uri /index.html;
          }
        }
      ` },
      { title: 'Terminal', code: 'docker compose up --build' },
    ],
  },
  {
    title: t('Mit Git sichern', 'Save it with Git'),
    text: t(
      'Lege ein Repository an, sobald die API zum ersten Mal läuft, und speichere danach jeden Schritt. Wichtig: `.env` gehört in die `.gitignore`, **bevor** du das erste Mal speicherst. Was einmal im Verlauf steht, lässt sich nur mühsam entfernen.',
      'Create a repository as soon as the API runs for the first time, and save every step after that. Important: put `.env` into `.gitignore` **before** the first commit. Whatever is in the history once is hard to remove.',
    ),
    code: [{ title: 'Terminal', code: js`
      git init
      echo ".env" >> .gitignore
      git add .
      git commit -m "Todo API with Spring Boot"
    ` }],
  },
]
