import type { SchrittMeta } from '../project/meta'

/**
 * The second project: the backend of the todo app, step by step - from plain Java classes to three
 * containers. Only the metadata (navigation, search, "builds on"); tasks, code and tests live in
 * steps/ and are loaded when a step is opened.
 */
export const apiSteps: SchrittMeta[] = [
  {
    id: 'api-1-modell',
    titel: { de: 'Datenmodell in Java', en: 'Data model in Java' },
    kurz: { de: 'Die Logik der ToDo-Liste als reine Java-Klassen - noch ohne Spring.', en: 'The logic of the todo list as plain Java classes - no Spring yet.' },
    dauer: 25,
    grundlagen: ['java-klassen', 'java-collections', 'java-fehler'],
    lernziele: {
      de: ['Daten und Regeln auf zwei Klassen verteilen', 'Eine Liste filtern, sortieren und aufräumen', 'Unbekannte ids mit einer Exception melden'],
      en: ['Split data and rules into two classes', 'Filter, sort and clean up a list', 'Report unknown ids with an exception'],
    },
    stichworte: ['enum', 'ArrayList', 'Comparator', 'reversed', 'removeIf', 'IllegalArgumentException', 'Priorität', 'priority'],
  },
  {
    id: 'api-2-rest',
    titel: { de: 'Eine REST-API', en: 'A REST API' },
    kurz: { de: 'Die Klassen aus Schritt 1 bekommen Endpunkte - die Daten liegen noch im Speicher.', en: 'The classes from step 1 get endpoints - the data still lives in memory.' },
    dauer: 35,
    grundlagen: ['spring-start', 'spring-beans', 'spring-rest', 'api-1-modell'],
    lernziele: {
      de: ['Einen Service als Bean bereitstellen', 'Endpunkte mit passenden Methoden und Status-Codes schreiben', 'JSON lesen und zurückgeben'],
      en: ['Provide a service as a bean', 'Write endpoints with fitting methods and status codes', 'Read and return JSON'],
    },
    stichworte: ['@RestController', '@Service', '@RequestBody', '@PathVariable', 'CRUD', '201', '204'],
  },
  {
    id: 'api-3-datenbank',
    titel: { de: 'Speichern in der Datenbank', en: 'Saving to the database' },
    kurz: { de: 'Entity und Repository ersetzen die Liste - und die API lernt filtern.', en: 'Entity and repository replace the list - and the API learns to filter.' },
    dauer: 35,
    grundlagen: ['spring-daten', 'sql-tabellen', 'api-2-rest'],
    lernziele: {
      de: ['Aus einer Klasse eine Entity machen', 'Ein Repository mit eigener Abfrage nutzen', 'Einen optionalen Filter anbieten'],
      en: ['Turn a class into an entity', 'Use a repository with your own query', 'Offer an optional filter'],
    },
    stichworte: ['@Entity', 'JpaRepository', 'findByDone', '@Enumerated', '@RequestParam', 'Filter', 'JPA'],
  },
  {
    id: 'api-4-validierung',
    titel: { de: 'Eingaben prüfen', en: 'Validating input' },
    kurz: { de: 'Eigene Typen für Anfrage und Antwort - und ungültige Daten kommen gar nicht erst durch.', en: 'Separate types for request and response - and invalid data never gets through.' },
    dauer: 30,
    grundlagen: ['spring-fehler', 'api-3-datenbank'],
    lernziele: {
      de: ['Entity und JSON voneinander trennen', 'Regeln mit Annotationen beschreiben', 'Einen Standardwert setzen'],
      en: ['Separate entity and JSON', 'Describe rules with annotations', 'Set a default value'],
    },
    stichworte: ['DTO', 'record', '@Valid', '@NotBlank', '@Size', '400', 'Validierung', 'validation'],
  },
  {
    id: 'api-5-fehler',
    titel: { de: 'Saubere Fehlermeldungen', en: 'Clean error answers' },
    kurz: { de: 'Nicht gefunden wird 404, doppelt wird 409 - mit einer Erklärung statt eines Absturzes.', en: 'Not found becomes 404, duplicate becomes 409 - with an explanation instead of a crash.' },
    dauer: 30,
    grundlagen: ['spring-fehler', 'java-fehler', 'api-4-validierung'],
    lernziele: {
      de: ['Eigene Exceptions für fachliche Fehler schreiben', 'Exceptions an einer Stelle in Antworten übersetzen', '404 und 409 richtig einsetzen'],
      en: ['Write your own exceptions for business errors', 'Translate exceptions into answers in one place', 'Use 404 and 409 correctly'],
    },
    stichworte: ['@RestControllerAdvice', '@ExceptionHandler', 'ProblemDetail', '404', '409', 'Conflict', 'Exception'],
  },
  {
    id: 'api-6-konfig',
    titel: { de: 'Regeln und Konfiguration', en: 'Rules and configuration' },
    kurz: { de: 'Eine einstellbare Obergrenze für offene Todos - und Beispieldaten nur beim Entwickeln.', en: 'A configurable limit for open todos - and sample data only during development.' },
    dauer: 30,
    grundlagen: ['spring-konfig', 'api-5-fehler'],
    lernziele: {
      de: ['Einstellungen aus application.properties lesen', 'Eine Regel im Service durchsetzen', 'Beans an ein Profil binden'],
      en: ['Read settings from application.properties', 'Enforce a rule in the service', 'Bind beans to a profile'],
    },
    stichworte: ['@Value', '@Profile', 'application.properties', 'CommandLineRunner', 'Testdaten', 'sample data', 'dev'],
  },
  {
    id: 'api-7-tests',
    titel: { de: 'Eigene Tests für die API', en: 'Your own tests for the API' },
    kurz: { de: 'Du schreibst Anfragen mit erwarteten Antworten - gute Tests entdecken jeden eingebauten Fehler.', en: 'You write requests with expected answers - good tests discover every planted bug.' },
    dauer: 40,
    grundlagen: ['spring-konfig', 'api-6-konfig'],
    lernziele: {
      de: ['Verhalten statt Umsetzung testen', 'Erfolgs- und Fehlerfälle abdecken', 'Prüfen, ob die eigenen Tests wirklich etwas finden'],
      en: ['Test behavior instead of implementation', 'Cover success and error cases', 'Check that your own tests really find something'],
    },
    stichworte: ['.http', 'MockMvc', 'Integrationstest', 'integration test', 'Mutationstest', 'mutation test', 'Testfall', 'test case'],
  },
  {
    id: 'api-8-compose',
    titel: { de: 'Alles zusammen mit Docker Compose', en: 'Everything together with Docker Compose' },
    kurz: { de: 'React-App, API und PostgreSQL starten mit einem einzigen Befehl.', en: 'React app, API and PostgreSQL start with a single command.' },
    dauer: 35,
    grundlagen: ['docker-dockerfile', 'docker-compose', 'spring-react', 'api-6-konfig'],
    lernziele: {
      de: ['Drei Services selbst beschreiben', 'Nur das Nötige nach außen öffnen', 'Passwörter aus der Datei heraushalten'],
      en: ['Describe three services yourself', 'Expose only what is needed', 'Keep passwords out of the file'],
    },
    stichworte: ['compose.yaml', 'PostgreSQL', 'healthcheck', 'volume', '.env', 'Container', 'depends_on'],
  },
  {
    id: 'api-9-challenge',
    titel: { de: 'Challenge: Ausgaben-API von null', en: 'Challenge: expenses API from scratch' },
    kurz: { de: 'Nur Anforderungen und Tests, keine Vorlage: ein eigenes Backend für ein Haushaltsbuch.', en: 'Only requirements and tests, no template: your own backend for a household budget.' },
    dauer: 90,
    grundlagen: ['api-6-konfig', 'java-collections'],
    lernziele: {
      de: ['Eine API nur aus Anforderungen bauen', 'Geldbeträge ohne Rundungsfehler speichern', 'Daten je Gruppe zusammenzählen'],
      en: ['Build an API from requirements alone', 'Store amounts of money without rounding errors', 'Add up data per group'],
    },
    stichworte: ['challenge', 'expenses', 'Ausgaben', 'Haushaltsbuch', 'budget', 'PUT', 'summary', 'Cent'],
  },
]
