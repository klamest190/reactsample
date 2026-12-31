# Lernpfad · Learning Path

Eine interaktive Wissensdatenbank mit **React 19 + TypeScript + Tailwind CSS v4 + Vite**: erst die
JavaScript-Grundlagen, dann TypeScript, dann React und ausführlich die Hooks. In jedem Kapitel gibt es
„Probier's selbst“-Editoren, in denen man Code direkt im Browser ändert und ausführt.

Obendrauf kommt ein **eigenständiger Java-Teil** (Teil 7). Auch dort läuft der Code im Browser -
ausgeführt von einer kleinen Java-Laufzeit, die zum Projekt gehört (`src/java/`). Java, JavaScript
und React sind dabei sauber getrennt; wo was liegt, steht unter [Der Java-Teil](#der-java-teil).

Darauf baut **Teil 8: Spring Boot & Docker** auf - ein Backend für die ToDo-App. Spring läuft als
kleine Nachbildung (`src/spring/`) auf der Java-Laufzeit, Docker als Simulator (`src/docker/`); beides
ohne Server und ohne Netzwerk, aber mit denselben Regeln und Meldungen wie das Original. Mehr unter
[Der Backend-Teil](#der-backend-teil).

**Teil 9: Datenbanken mit PostgreSQL** bringt SQL bei - und hier läuft kein Nachbau, sondern **echtes
PostgreSQL 18**, als WebAssembly im Browser ([PGlite](https://pglite.dev)). Zum Experimentieren gibt es
eine fertige Shop-Datenbank, die bei jedem Lauf frisch startet. Mehr unter
[Der Datenbank-Teil](#der-datenbank-teil).

**Teil 10 und 11: Claude Code** sind ein Werkzeug statt einer Sprache: der KI-Agent Claude Code im
Terminal, von Grund auf - wie Sprachmodelle und Agenten arbeiten, Installation, Befehle, Kontext, gute
Aufträge, der Agentic Loop und Git (Teil 10), dann Einstellungen, Hooks, Skills, Subagents, MCP, Plugins,
Automatisierung in der CI, Sicherheit und ein Praxisprojekt (Teil 11). Geübt wird in einem simulierten
Claude-Code-Terminal (`src/claude/`), das Aufgaben selbst prüft. Mehr unter
[Der Claude-Code-Teil](#der-claude-code-teil).

**Teil 13: Python & KI** fängt bei null an und führt bis zum eigenen Agenten: Sprache, NumPy, Datenaufbereitung,
maschinelles Lernen, ein neuronales Netz von Hand, Sprachmodelle, die Claude API, RAG und Agenten. Hier läuft
**echtes CPython 3.14** als WebAssembly ([Pyodide](https://pyodide.org)), ausgeliefert von der Seite selbst. Mehr
unter [Der Python-Teil](#der-python-teil).

**Alles ist frei erreichbar** - es gibt keine Level und nichts wird freigeschaltet. Den roten Faden
liefern Querverweise („Baut auf“, „Darauf bauen auf“) und ein durchgehendes **ToDo-App-Projekt**, das
mit den Kapiteln wächst.

Der Kurs ist **zweisprachig (Deutsch/Englisch)** - umschaltbar oben rechts. Übersetzt wird der Text
drumherum; **Codebeispiele sind in beiden Sprachen identisch und immer Englisch** (`count`, `todos`, `handleClick`).

*An interactive, bilingual (German/English) course: JavaScript fundamentals, React basics and React
hooks in depth - plus a self-contained Java part with its own runtime in the browser. With runnable
editors, auto-graded exercises and quizzes. Switch the language at the top right.*

## Starten

```bash
npm install     # einmalig
npm run dev     # Entwicklungsserver auf http://localhost:5173
npm run build   # Produktionsbuild nach dist/
npm run preview # Produktionsbuild lokal ansehen
npm run lint    # oxlint
npm test              # Vitest: Unit-Tests, Hooks/Komponenten (jsdom) und alle Beispiele der Teile 7-9 und 13 in Node
npm run test:coverage # dasselbe mit Abdeckungsbericht (coverage/)
npm run e2e:content  # Selbsttest: führt alle Beispiele, Übungen und Projektschritte aus
npm test -- java     # nur Teil 7: die Java-Laufzeit und alle Java-Beispiele (ohne Browser)
npm test -- backend  # nur Teil 8: Spring-Laufzeit, Docker-Simulator und alle Beispiele (ohne Browser)
npm test -- sql      # nur Teil 9: SQL-Laufzeit, Beispieldatenbank und alle Beispiele auf echtem PostgreSQL (ohne Browser)
npm test -- python   # nur Teil 13: Python-Laufzeit und alle Beispiele auf echtem CPython (ohne Browser)
npm run e2e:pages   # jede Seite im Produktions-Build: Fehler, Musterlösungen, Barrierefreiheit, Handy, App-Funktionen
```

Bei jedem Push auf `main` laufen alle Prüfungen in GitHub Actions (`.github/workflows/ci.yml`).

### Selbsttest der Inhalte

`npm run e2e:content` startet den Dev-Server, öffnet `selftest.html` im installierten Chrome
(oder Edge) und prüft mit denselben Funktionen wie die Editoren der App:

- jedes Beispiel läuft ohne Fehler,
- jede Musterlösung besteht alle ihre Tests - und der Startcode besteht sie **nicht**,
- TypeScript-Beispiele haben keine Typfehler,
- selbst geschriebene Tests erkennen jede eingebaute Fehler-Variante (Mutationstest).

Einzelne Teile prüfen: `npm run e2e:content -- praxis-` (alles, dessen ID so beginnt).
Mit `-- --build` läuft derselbe Test auf dem Produktions-Build - manche Fehler gibt es nur dort.

### Seitentest

`npm run e2e:pages` baut die App wie `npm run build` und öffnet jede Seite (Start, Kursseiten, Übungsliste, Glossar,
Projektschritte, alle Kapitel und Playgrounds) im installierten Chrome:

- keine JavaScript-Fehler auf der Seite,
- jede Zusatzübung aufgeklappt, jede Musterlösung übernommen - alle Tests grün, kein Editor hängt,
- keine Verstöße gegen Barrierefreiheit laut [axe-core](https://github.com/dequelabs/axe-core)
  (hell und dunkel), ein `<main>`, keine übersprungenen Überschriften,
- auf Handybreite (390 px) kein seitliches Scrollen,
- die App selbst: Sprache und Farbschema umschalten, Suche, gespeicherter Code, Fortschritt, Playground.

Vorschauen mit dem Code der Lernenden (`data-vorschau`) sind von den Barrierefreiheits-Regeln
ausgenommen - Beispielcode darf ein eigenes `<main>` oder `<h1>` haben.

## Aufbau eines Kapitels

Jedes Kapitel folgt derselben Struktur:

1. **Lernziele** - was man danach kann
2. **Erklärung** mit Codebeispielen
3. **🧪 Probier's selbst** - Editor mit Ausführen-Knopf (JavaScript, JSX oder Java)
4. **👀 Live-Demos** - in TypeScript geschriebene Komponenten aus dem Projekt
5. **🏋️ Übung** - Aufgabe mit automatischen Tests, gestuften Tipps und Musterlösung
6. **✅ Quiz** und **📌 Zusammenfassung**
7. **🏋️ Übungen** (optional, eingeklappt) - gestuft: *Vorhersagen → Fehler finden → Ergänzen → Frei schreiben*,
   einzelne sind als *↺ Wiederholung* eines früheren Kapitels markiert
8. **🧵 Roter Faden** - in welchen Projektschritten das Kapitel angewendet wird und welche Kapitel darauf aufbauen

Im Kopf steht zusätzlich **„Baut auf“** mit Links auf die vorausgesetzten Kapitel.

Der Fortschritt („Kapitel abschließen“) und der Code in den Editoren werden im
`localStorage` gespeichert.

## Der Lernpfad

| Teil | Kapitel |
|------|---------|
| **1 · JavaScript-Grundlagen** | Variablen & Datentypen · Operatoren & Bedingungen · Funktionen & Closures · Arrays · Objekte & Destructuring · Referenzen & Immutability · Asynchrones JS · DOM, Events & Module |
| **2 · TypeScript-Grundlagen** | Warum TypeScript? · Objekttypen & Interfaces · Funktionen typisieren · Unions & Narrowing · Generics · Typ-Operatoren & Utility Types · Klassen, Enums & Module · Fortgeschrittene Typen & Praxis |
| **3 · React-Grundlagen** | Komponenten & JSX · Props, Listen & Bedingungen · Events & State · State teilen & Datenfluss |
| **4 · React Hooks im Detail** | Hook-Regeln & `useState` · `useEffect` · `useRef` · `useMemo`/`useCallback`/`memo` · `useReducer` · `useContext` · Eigene Hooks · `useTransition`/`useDeferredValue` · `use`, `useActionState`, `useOptimistic`, `useFormStatus` |
| **5 · Praxis & Muster** | Formulare · Daten laden · Komposition & Portale · Fehlerbehandlung · Tailwind CSS · Lokal entwickeln (Vite, DevTools, Debugging) · Abschlussprojekt (Gewohnheiten-Tracker) |
| **6 · Projekt: ToDo-App** | Datenmodell als Funktionen · DOM-Version · Komponenten & Props · State & Events · Datenfluss & Filter · `useReducer` · Speichern mit `useEffect` & eigenem Hook · Fokus mit `useRef` · Context · Validierung · Startdaten laden · **Challenge: von null** |
| **7 · Java-Grundlagen** ☕ | Hallo Java · Typen & Variablen · Bedingungen & Schleifen · Methoden · Arrays & Strings · Klassen & Objekte · Vererbung & Interfaces · Collections & Generics · Exceptions · **Java, JavaScript & React im Vergleich** |
| **8 · Backend: Spring Boot & Docker** 🍃 | Hallo Spring Boot · Beans & Dependency Injection · REST-APIs · Validierung & Fehlerbehandlung · Spring Data JPA · Konfiguration, Profile & Tests · **React trifft Spring Boot** (Full-Stack-Werkstatt) · Container & Images · Dockerfile · **Docker Compose** |
| **9 · Datenbanken: SQL mit PostgreSQL** 🐘 | Tabellen & SELECT · Filtern mit WHERE · Zählen & Gruppieren · JOIN · Daten ändern & Transaktionen · Tabellen entwerfen (CREATE TABLE, Indizes) · Unterabfragen, CTEs & Window Functions |
| **10 · Claude Code: Grundlagen** 🤖 | Wie KI-Agenten arbeiten · Setup & Grundlagen · Slash-Commands · Kontext & Dateien (CLAUDE.md, `@`) · Gute Aufträge formulieren · Agentic Loop & Tools (Erlaubnisse, Modi, Regeln) · Git-Workflows & Checkpoints |
| **11 · Claude Code: Erweitern & Automatisieren** 🧩 | Einstellungen · Hooks · **Skills** · Subagents · MCP · Plugins & Marketplaces · Headless & CI · Sicher arbeiten · **Praxisprojekt: ein Feature von Anfang bis Ende** |
| **12 · Projekt: ToDo-API** 🧾 | Datenmodell in Java · REST-API · Datenbank · Eingaben prüfen · Saubere Fehler · Regeln & Konfiguration · **Eigene Tests für die API** · Docker Compose · **Challenge: Ausgaben-API** · Anleitung für den eigenen Rechner |
| **13 · Python & künstliche Intelligenz** | Python kennenlernen · Variablen · Bedingungen & Schleifen · Funktionen · Listen & Comprehensions · Dictionaries & Sets · Klassen & Dataclasses · Fehler, Dateien & Module · NumPy · Daten vorbereiten · **Maschinelles Lernen** · **Neuronale Netze** · **Wie Sprachmodelle funktionieren** · **Ein Sprachmodell per API nutzen** · **RAG & KI-Agenten** |

Teil 7 ist **eigenständig**: Er setzt keinen der Teile 1-6 voraus und benutzt nichts daraus. Die
Querverweise dorthin sind Vergleiche, keine Voraussetzungen. Teil 8 setzt Teil 7 voraus (Klassen,
Records, Collections) und für das Kapitel „React trifft Spring Boot“ auch `fetch` aus Teil 5.
Teil 9 steht wieder für sich: SQL braucht keine Programmiersprache. Die Verweise auf Spring Data und
Docker zeigen nur, wo das Wissen im Backend gebraucht wird.
Die Teile 10 und 11 stehen im Bereich „KI & Werkzeuge“ und setzen nur das Arbeiten im Terminal voraus
(„Lokal entwickeln“ aus Teil 5); Teil 11 baut auf Teil 10 auf.
Teil 12 wendet die Teile 7 bis 9 an. Er steht in der Navigation am Ende des Backends und hat nur deshalb die
Nummer 12, damit sich die Kapitelnummern der Teile 10 und 11 nicht verschieben.
Teil 13 setzt keinen anderen Teil voraus: Python beginnt bei der ersten Zeile, die KI-Kapitel bauen nur darauf auf.

Zum Nachschlagen gibt es außerdem:

- **Schritt für Schritt**: Jedes Kapitel ist in Schritte geteilt, dazu Quiz und Übungen. Die Startseite führt zum zuletzt
  offenen Schritt zurück. Wer lieber am Stück liest, schaltet oben auf „Alles auf einer Seite“ um
- **Kursseiten** (`#/kurs/python`) mit allen Kapiteln in Einheiten, Fortschritt und den Kursen, auf denen sie aufbauen
- **Übungsliste** (`#/uebungen`): alle Zusatzübungen, filterbar nach Stufe, Kurs und Stand
- **🔍 Suche** (`Strg`/`⌘` + `K`) über Kurse, Kapitel, Stichworte, Glossar und Projektschritte
- **📚 Glossar** mit rund 130 Begriffen (`#/glossar/closure` springt direkt zu einem Eintrag)
- **🧵 Projektübersichten** (`#/projekt`, `#/api-projekt`) mit dem Vorwissen jedes Schritts
- **🛝 Playground** (`#/playground/<teil>`) - siehe [Der Playground](#der-playground)

### Das ToDo-Projekt

Jeder Schritt startet mit der **Lösung des vorherigen** - man kann also überall einsteigen. Alle Schritte
folgen denselben Konventionen, die die Tests prüfen: Eingabefeld „What needs to be done?“, Knopf „Add“,
`<li>` mit Checkbox und Klasse `done`, Löschknopf ✕, Filter All/Open/Done mit `aria-pressed`,
„n open“, „Clear done“ und der `localStorage`-Schlüssel `todos`.

### Das API-Projekt

Teil 12 baut in 9 Schritten das Backend dazu: `GET/POST /api/todos`, `PATCH /{id}/toggle`, `DELETE /{id}` und
`DELETE /done`. Inhalte in `src/course/apiProject/`, dieselbe Schrittseite wie beim ToDo-Projekt.

- **Schritt 7 dreht die Rollen um** (`modus="http"`, `TryItHttp.tsx`): Die Lernenden schreiben Anfragen mit
  erwarteten Antworten. Sie laufen gegen die richtige API und gegen acht Fassungen mit je einem Fehler - jede
  muss auffallen. Die Fassungen entstehen mit `withBug` aus der Lösung von Schritt 6.
- **Die Übersichtsseite endet mit einer Anleitung** (`guideSteps.ts`), wie die API mit echtem Spring Boot,
  PostgreSQL und Docker auf dem eigenen Rechner läuft.
- `npm test -- apiProject` prüft alle Schritte in Sekunden: Lösung grün, Startcode rot, alle Fehler gefunden.
- Zusätzlich liefen die Lösungen der Schritte 2-6 und 9 mit denselben HTTP-Tests in echtem Spring Boot 4.2
  (H2 statt PostgreSQL, Dezember 2026, einmalig von Hand).

## Projektstruktur

Die Sprachen sind an der Ordnerstruktur ablesbar: ☕ nur Java, 🟨 nur JavaScript, ⚛️ React.

```
src/
  java/                  ☕ Die Java-Laufzeit - reines TypeScript, kein React, kein DOM
    lexer.ts               Zeichen → Token
    parser.ts              Token → Syntaxbaum (ast.ts)
    typeChecker.ts         Typprüfung VOR dem Lauf - das, was javac macht
    interpreter.ts         Führt den Syntaxbaum aus - die Rolle der JVM
    library.ts             System.out, Math, String, ArrayList, HashMap, Exceptions …
    values.ts              int/double/String/Objekte zur Laufzeit, Java-Ausgabeformat
    index.ts               javaAusfuehren() + javaPruefen() - die einzige Tür nach außen
    selftest.ts            Java-Programme mit der Ausgabe, die echtes Java liefern würde
    contents.ts            Prüft die Beispiele der Kapitel (von beiden Selbsttests genutzt)
    extension.ts           Schnittstelle für Bibliotheken, die der Laufzeit Klassen beibringen (Spring)
  spring/                🍃 Teil 8: Spring Boot auf der Java-Laufzeit - kein React, kein DOM
    index.ts               springStart / springRun / springCheck - die Tür nach außen
    context.ts             Komponenten-Scan, Beans, Dependency Injection, Startfehler wie Spring Boot
    web.ts                 Routing, @PathVariable/@RequestParam/@RequestBody, Status-Codes, @ExceptionHandler
    json.ts                Objekte ↔ JSON nach den Regeln von Jackson (Getter, Records, Setter)
    data.ts                Spring Data: Repositories ohne Implementierung, Abfragen aus Methodennamen, SQL-Log
    validation.ts          Bean Validation (@NotBlank, @Size, @Min …) mit den Standardmeldungen
    config.ts              application.properties, Platzhalter, Profile, #---
    library.ts             ResponseEntity, HttpStatus, ProblemDetail, SpringApplication …
    http.ts                Anfragen in .http-Notation mit erwarteter Antwort (→ 201 {…})
    selftest.ts            Spring-Anwendungen mit der Antwort, die echtes Spring Boot gäbe
    contents.ts            Prüft die Spring-Beispiele der Kapitel
  docker/                🐳 Teil 8: Docker-Simulator - kein React, kein DOM
    build.ts               docker build: Schichten, Cache, Multi-Stage, .dockerignore, Lint-Hinweise
    compose.ts             docker compose up: Prüfung wie Compose, Startreihenfolge, typische Fehler
    cli.ts                 das Terminal: run, ps, logs, exec, stop, rm, build, curl …
    dockerfile.ts yaml.ts  Parser für Dockerfile und compose.yaml
    images.ts projects.ts  bekannte Images mit Größen, die Kursprojekte als Build-Kontext
    selftest.ts contents.ts  Simulator-Selbsttest und Prüfung der Kapitelbeispiele
  sql/                   🐘 Teil 9: echtes PostgreSQL (PGlite) - kein React, kein DOM
    dataset.ts             Die Beispieldatenbank (Shop) als SQL + Tabellenliste für die Anzeige
    statements.ts          Skript → Anweisungen (Strings, Kommentare, $$-Quotes, psql-Befehle wie \dt)
    engine.ts              Datenbank zurücksetzen, Anweisungen einzeln ausführen, \d und \dt, Fehler → Zeile
    worker.ts client.ts    PostgreSQL im Web Worker; Warteschlange und 10-s-Abbruch im Browser
    check.ts               Tests der Übungen (Vergleich mit der Musterlösung) und Prüfung der Kapitelbeispiele
  python/                🐍 Teil 13: echtes CPython (Pyodide) - kein React, kein DOM
    runner.py              Führt Skript und Tests in einem frischen Namensraum und Ordner aus, übersetzt Fehler
    engine.ts              Pyodide laden, NumPy bei Bedarf, runner.py aufrufen (Browser und Node)
    worker.ts client.ts    Python im Web Worker; Warteschlange und Abbruch bei Endlosschleifen
    anthropic_stub.py      Ersatz für das Paket anthropic: gleiche Aufrufe, simulierte Antworten
    contents.ts            Prüft die Beispiele der Kapitel
    wheels/                NumPy als mitgeliefertes Wheel (scripts/update-numpy.mjs)
  claude/                🤖 Teile 10 + 11: Claude-Code-Simulator - kein React, kein DOM
    session.ts             Zustandsmaschine: Shell → Login → Eingabe ⇄ Erlaubnisdialog; Checkpoints, Plan-Modus, -p
    commands.ts            Slash-Commands (/help, /compact, /clear, /usage, /context, /init, /skills, /hooks, /mcp …)
    agent.ts               Prompt → Absicht → Tool-Schritte (erklären, reparieren, git, Skills, Feature, Sicherheit …)
    hooks.ts mcp.ts        Hooks (PreToolUse/PostToolUse) · MCP-Server (claude mcp add/list, /mcp, mcp__-Werkzeuge)
    plugins.ts subagents.ts  /plugin mit Marketplace und Namensraum · Explore und eigene Subagents
    workspace.ts           das simulierte Projekt (ToDo-App mit Fehler), Skills, Hooks, Plugins, Prompt-Injection-Datei
    tasks.ts               Aufgaben gegen die Ereignisse der Sitzung prüfen
  main.tsx                 Einstiegspunkt: createRoot, StrictMode, ThemeProvider
  App.tsx                  Layout, Routing über den URL-Hash, Lernfortschritt, Sprachumschalter
  i18n/
    LanguageContext.tsx    Sprache (de/en) als Context + localStorage, useSprache(), useTexte()
    messages.ts            Alle Oberflächentexte in beiden Sprachen (typgeprüft)
  index.css                Tailwind, Dark Mode, Design-Tokens, Styles für die Editor-Vorschau
  course/
    course.ts              Reihenfolge der Teile, roter Faden (GRUNDLAGEN), alleKapitel
    parts/                 Ein Teil pro Datei: Kapitel mit Titel, Lernzielen, Suchbegriffen, Komponente
      types.ts             Teil, Kapitel, laden() für nachgeladene Kapitel
    glossary.ts            Glossar-Einträge (zweisprachig, Code Englisch, Kapitel-Links)
    exercises/             Zusätzliche gestufte Übungen pro Kapitel, pro Teil nachgeladen
      types.ts             Vorhersage | CodeUebung (fehler, ergaenzen, frei)
    projekt/
      meta.ts              Die 15 Projektschritte: Titel, Vorwissen, Stichworte
      steps/               Einleitung, Anforderungen, Start, Lösung, Tests und Tipps pro Schritt
        code.ts tests.ts   Code-Bausteine der Lösungen und gemeinsame Tests
        basics.ts hooks.ts advanced.ts challenge.ts              Schritte 1-5, 6-11, 12-14, 15
      ProjectStep.tsx      Eine Seite für alle Schritte beider Projekte
    apiProject/            Teil 12: meta.ts, code.ts, steps/ und die Anleitung für den eigenen Rechner
    js/ typescript/ react/ hooks/ practice/
      Name.tsx             Kapiteltext Deutsch
      Name.en.tsx          Kapiteltext Englisch
      Name.code.ts         Codebeispiele, Tests und Lösungen - gemeinsam für beide Sprachen
    java/                ☕ Teil 7, gleicher Aufbau - der Code in den .code.ts ist Java
    backend/             🍃 Teil 8, gleicher Aufbau - Java mit Spring, Dockerfiles, compose.yaml
    sql/                 🐘 Teil 9, gleicher Aufbau - der Code in den .code.ts ist SQL
    claude/              🤖 Teile 10 + 11 als Daten: eine Datei pro Lektion, ClaudeLesson.tsx (geteilte Ansicht)
    python/              🐍 Teil 13, gleicher Aufbau - der Code in den .code.ts ist Python
    units.ts               Einheiten jedes Kurses
    demos/                 Interaktive TypeScript-Demos, von beiden Sprachfassungen genutzt
    playground/            Vorlagen und Bausteine der Playgrounds, eine Datei pro Teil (siehe unten)
  learning/                  Die Lern-Bausteine
    TryIt.tsx              "Probier's selbst": Props aller Modi, wählt den passenden Editor
    TryItJs.tsx            Editor für JavaScript und TypeScript (Sandbox-iframe)
    TryItReact.tsx         Editor für React mit Vorschau
    TryItTest.tsx          Editor für eigene Tests (Vitest + Testing Library)
    TryItJava.tsx          Editor für Java (Teil 7)
    TryItSql.tsx           SQL-Editor (Teil 9), darüber SqlDataPanel.tsx mit den Beispieldaten
    TryItPython.tsx        Editor für Python (Teil 13)
    EditorFrame.tsx        Was alle Editoren teilen: Rahmen mit Knöpfen, Tipps, Lösung, Konsole, Testergebnisse
    editorChecks.ts        Prüfung kurz nach dem letzten Tastendruck, rote Linien unter ganzen Zeilen
    modes.ts               Alle Modi und Editorsprachen an einer Stelle: Typen, Abzeichen, Hervorhebung, Kommentarzeichen
    CodeEditor.tsx         Editor: Textarea über eingefärbtem <pre>, mit Autovervollständigung
    insertion.ts           Code-Bausteine mit passender Einrückung einfügen (Playground)
    suggestions.ts         Vorschläge (console.log, Array-Methoden, Hooks, JSX …) mit Erklärungen
    highlight.tsx          Mini-Syntax-Highlighter
    jsSandbox.ts         🟨 HTML-Dokument für die JS-Sandbox inkl. Testläufer
    reactCompile.ts      ⚛️  JSX mit sucrase übersetzen und als Komponente ausführen
    CodeBlock.tsx          Statisches Codebeispiel
    Quiz.tsx               Multiple-Choice-Fragen
    Exercises.tsx          Einklappbare Übungskarten (Vorhersage oder Editor)
    Text.tsx               Mini-Syntax für Texte aus Daten: `code`, **fett**, [[kapitel-id]]
    reactTestKit.ts        Mini-Testing-Library für React-Übungen
    source.ts              js`…` / java`…` Tag für Codebeispiele (roh, automatisch ausgerückt)
  pages/
    HomePage.tsx           Letzter Schritt oder Start-Editor, darunter die Kurse nach Bereichen
    CoursePage.tsx         Ein Kurs oder Projekt: Kapitel, Fortschritt, Vorwissen
    ChapterPage.tsx        Rahmen eines Kapitels: Kopf mit "Baut auf", Lernziele, Inhalt, Übungen
    ExercisesPage.tsx      Alle Übungen mit Filtern
    GlossaryPage.tsx       Alphabetisches Glossar mit Filter und Sprungmarken
    Playground.tsx         Freies Programmieren mit Vorlagen und Bausteinen, ein Editor pro Teil
  components/
    Ui.tsx                 Abschnitt, P, Demo, Hinweis, Merke, Button, Eingabe, …
    Header.tsx             Kopfzeile: Kurse, Übungen, Playground, Glossar, Suche, Fortschritt
    CourseArt.tsx          Das Bild jedes Kurses als SVG
    CourseNav.tsx          Kapitel und Schritte des Kurses neben der Lektion, einklappbar, am Handy als Overlay
    LessonBar.tsx          Leiste unten: zurück, weiter zum nächsten Schritt, Kapitel abschließen
    Search.tsx             Suchdialog (Strg/⌘ + K), komplett per Tastatur bedienbar
    ChapterLink.tsx        Links auf Kapitel: <Verweis nr="1.6" />, <KapitelChip id="…" />
    ErrorBoundary.tsx      Klassen-Komponente, die Render-Fehler abfängt
  context/
    ThemeContext.tsx       Context + Provider + eigener Hook (Hell/Dunkel)
  hooks/
    useHashRoute.ts        Mini-Router mit useSyncExternalStore
    useLocalStorage.ts     State, der einen Reload überlebt
    useDebounce.ts         Wert verzögert weitergeben
    useToggle.ts           An/Aus in einer Zeile
    useWindowSize.ts       Browser-Event abonnieren und abmelden
    usePrevious.ts         Vorherigen Wert merken
```

## Wie die Editoren funktionieren

**JavaScript** läuft in einem `<iframe sandbox="allow-scripts allow-forms">` als ES-Modul (dadurch geht auch
Top-Level-`await`). Eine kleine Brücke leitet `console.log`, Fehler (mit Zeilennummer) und
Testergebnisse per `postMessage` an die Seite weiter. Bei jedem Ausführen entsteht ein frisches
iframe. Hat eine Übung eine sichtbare Vorschau *und* Tests, laufen die Tests in einem zweiten,
unsichtbaren iframe - so verändern ihre Klicks die Vorschau nicht. Übungen definieren Tests als Ausdrücke
und können gestufte Tipps mitbringen (`tipps: { de: [...], en: [...] }`), die man einzeln aufdeckt:

```tsx
<TryIt
  id="js-beispiel-uebung"
  aufgabe={<p>Schreibe summe(a, b).</p>}
  code={js`function summe(a, b) {}`}
  loesung={js`function summe(a, b) { return a + b }`}
  tests={[{ name: 'summe(2, 3) ist 5', ausdruck: 'summe(2, 3)', erwartet: 5 }]}
/>
```

**TypeScript** (`modus="ts"`, Teil 2) läuft in derselben Sandbox wie JavaScript. Vorher entfernt
sucrase die Typen (wie Vite, die Zeilennummern bleiben gleich), und nebenher prüft der echte
TypeScript-Compiler im Web Worker (`src/learning/typeCheck.worker.ts`) mit `strict` - Fehler erscheinen
rot unterschlängelt und in einer Liste unter dem Editor, das Programm läuft trotzdem. Übungen können
zusätzlich **Typ-Tests** mitbringen: TypeScript-Code, der hinter den Code der Lernenden gehängt und nur
geprüft wird. Mit `// @ts-expect-error` testet man so auch, dass etwas *verboten* ist
(`src/learning/tsRunner.ts`):

```ts
typTests: [
  { name: { de: 'isbn ist optional', en: 'isbn is optional' }, code: "const b: Book = { id: 1, title: 'Emma' }" },
  { name: { de: 'id ist readonly', en: 'id is readonly' }, code: 'declare const b: Book\n// @ts-expect-error\nb.id = 5' },
]
```

**React** (`modus="react"`) übersetzt den Code mit [sucrase](https://github.com/alangpierce/sucrase)
(wird erst beim ersten Ausführen nachgeladen) und rendert die Komponente `App` in eine eigene
React-Wurzel. Alle Hooks sind ohne Import verfügbar, `import … from 'react'` funktioniert aber
auch. Timer aus dem Editor-Code werden beim nächsten Lauf automatisch gestoppt.

**Automatische Tests für React-Übungen** (`src/learning/reactTestKit.ts`) funktionieren wie eine kleine
Testing Library: Jeder Test rendert `App` frisch in einen unsichtbaren Container und bedient sie. Die
Tests stehen mit zweisprachigen Namen in `Name.code.ts` und laufen, sobald man auf ▶ Ausführen klickt:

```ts
tests: [
  {
    name: { de: 'Send leert das Feld', en: 'Send clears the field' },
    pruefung: js`
      await render()
      await type(field('textarea'), 'Hi')
      await click(button('Send'))
      expect(field('textarea').value).toBe('')
    `,
  },
]
```

Verfügbar sind u. a. `render`, `remount`, `click`, `type`, `check`, `blur`, `press` (Taste), `focused`, `submit`, `wait`, `waitFor`,
`text`, `getByText`, `button`, `field`, `find`, `findAll`, `within`, `expect` (`toBe`, `toEqual`,
`toContain`, `toMatch`, `toHaveLength`, `toBeDisabled` … auch mit `.not`), `logs`, `title`, `code`
(Quelltext) und `mockFetch`. localStorage, `document.title`, `fetch` und `confirm` werden pro Test isoliert.

**Tailwind in den React-Editoren** (`src/learning/tailwind.ts`, `tailwindMotor.ts`): Das Seiten-CSS enthält
nur Klassen, die irgendwo im Projekt vorkommen. Deshalb läuft für die Vorschau zusätzlich die Tailwind-Engine
selbst im Browser (Paket `tailwindcss`, mit dem Theme und den Brand-Farben aus `index.css`) und erzeugt
CSS für genau die Klassen im Editor-Code - so wirkt jede Klasse. Dieselbe Engine liefert die
Autovervollständigung in `className="…"`, `cn(…)` und `clsx(…)`: alle Klassen und Varianten wie in VS Code,
mit Farbfeld und dem erzeugten CSS (Theme-Werte als Kommentar). Geladen wird sie erst, wenn ein Editor
sie braucht.

**Java** (`modus="java"`) läuft weder im iframe noch im Browser selbst, sondern in der Laufzeit unter
`src/java/` - siehe [Der Java-Teil](#der-java-teil).

**Spring, Dockerfile, Compose** (`modus="spring"`, `"dockerfile"`, `"compose"`, Teil 8) haben eigene
Editoren (`src/learning/TryItSpring.tsx`, `TryItDocker.tsx`), die erst nachgeladen werden, wenn sie gebraucht
werden - siehe [Der Backend-Teil](#der-backend-teil).

**SQL** (`modus="sql"`, Teil 9) hat einen eigenen Editor (`src/learning/TryItSql.tsx`), der PostgreSQL im
Web Worker startet - siehe [Der Datenbank-Teil](#der-datenbank-teil).

**Autovervollständigung:** Beim Tippen schlägt der Editor passende Einträge aus
`src/learning/suggestions.ts` vor, dazu Namen, die schon im Code stehen. Jeder Vorschlag hat eine kurze
Erklärung. ↑/↓ wählen, Enter/Tab fügen ein (`$0` in der Vorlage bestimmt die Cursorposition), Esc
schließt, Strg+Leertaste öffnet die Liste von Hand. Nach einem Punkt erscheinen Methoden wie `map` oder `filter`.
Für Java gibt es eine eigene Liste (`System.out.println`, `int`, `ArrayList` …) statt der JavaScript-Vorschläge.

**Im Playground: Monaco.** Dort läuft derselbe Editor wie in VS Code (`@monaco-editor/react`) - mit
echtem IntelliSense aus den Typen (Hover, Signaturhilfe, Member nach dem Punkt), Mehrfachcursor,
Klammern-Paaren und Suchen & Ersetzen. Die Vorschläge des Kurses kommen zusätzlich: dieselben rund
420 Einträge aus `suggestions.ts` samt Erklärung, als Monaco-Provider angemeldet. In den Kapiteln
bleibt der eigene Editor - Monaco wiegt gut ein Megabyte und würde sonst auf jeder Kapitelseite
mitkommen. Beide bieten nach außen dasselbe an, `EditorFrame` tauscht sie gegeneinander.

Die verbindliche Typprüfung bleibt auch im Playground der echte `tsc` im Web Worker; Monacos eigene
Diagnostics sind aus, seine Fehlerliste würde sonst neben einer zweiten Meinung stehen. Die Fehler
erscheinen als Marker im Editor und im Reiter „Probleme“.

## Der Playground

Für jeden Teil gibt es einen Editor zum freien Programmieren - ohne Aufgabe und ohne Tests
(`#/playground/javascript`, `/typescript`, `/react`, `/hooks`, `/praxis`, `/projekt`, `/java`, `/backend`, `/sql`, `/python`). Erreichbar über
die Kopfzeile, die Kursseiten und einen Hinweis am Ende jedes Kapitels; gewechselt wird über die Reiter auf der Seite. Damit man nicht vor einem leeren Blatt sitzt:

- **Vorlagen** ersetzen den ganzen Code durch ein fertiges kleines Programm (Zähler, FizzBuzz, Bankkonto …).
- **Bausteine** fügen per Klick ein Stück Code ein und führen danach aus. Hat man vorher in den Editor
  geklickt, landet der Baustein am Cursor - sonst an der passenden Stelle: in JavaScript unten, in React
  über `App` / im Rumpf von `App` / im JSX, in Java in `main` / als Methode / als eigene Klasse.
  Komponenten, Methoden und Klassen bringen ihren Aufruf gleich mit (`<Counter />`, `add(2, 3)`), fehlende
  Java- und React-Imports werden oben ergänzt.

Beides läuft über den Editor selbst, **Strg + Z** macht also jeden Klick rückgängig - jeder Baustein
ist ein eigener Schritt. Der Code wird wie bei jedem Editor im `localStorage` gespeichert (einmal pro Teil).

**Das Layout** ist eine kleine Entwicklungsumgebung:

- **Editor und Ausgabe sind teilbar** - der Griff dazwischen verschiebt sie, die Aufteilung wird gemerkt.
- **Die Ausgabe liegt in Reitern**: Konsole, Vorschau, Tests, Probleme - je nach Teil auch HTTP und Beans
  (Spring) oder das Abfrageergebnis (SQL). Der erste Reiter ist der wichtigste des jeweiligen Teils:
  bei JavaScript die Konsole, bei React die Vorschau.
- **Die Bausteine lassen sich einklappen**, dann bleibt nur eine schmale Leiste - mehr Platz für den Code.
- **Volle Breite**: Im Playground gibt es keine Seitenleiste. Am Handy steht der Editor vor den Bausteinen.
- **Unten eine Statusleiste**: Sprache, Zeile und Spalte des Cursors, Dauer des letzten Laufs, Minimap-Schalter.
- **Tasten**: Strg + Enter führt aus, F1 öffnet Monacos Befehlsliste, Strg + K bleibt die Suche der Seite.

| Datei | Aufgabe |
|-------|---------|
| `src/course/playground/<teil>.ts` | Vorlagen und Bausteine eines Teils (Code Englisch, Texte zweisprachig) |
| `src/course/playground/locations.ts` | Wohin ein Baustein ohne Cursor kommt (`ende`, `oben`, `komponente`, `jsx`, `main`, `methode`, `klasse`) |
| `src/learning/insertion.ts` | Einfügen mit passender Einrückung - von Editor und Selbsttest gemeinsam genutzt |
| `src/pages/Playground.tsx` | Die Seite: Teil-Auswahl, Vorlagen, Bausteinleiste, Editor |
| `src/learning/EditorWorkspace.tsx` | Das Layout: teilbare Bereiche, Reiter für die Ausgabe, Statusleiste |
| `src/learning/MonacoEditor.tsx` | Monaco mit demselben Vertrag wie der eigene Editor |
| `src/learning/monaco/` | Monaco einrichten: Themes, Sprachen, Vorschläge |

`npm run e2e:content -- playground-` prüft jede Vorlage, jeden Baustein an seiner automatischen Stelle
und alle Bausteine eines Teils zusammen (findet doppelte Variablennamen und falsche Einfügestellen).

## Der Java-Teil

Teil 7 ist bewusst so gebaut, dass man auf einen Blick sieht, wo Java aufhört und wo React anfängt.

**Die Grenze.** Die ganze App kennt von `src/java/` genau zwei Funktionen:

```ts
javaAusfuehren(quelltext, { sprache, tests, vorbereitung })  // → { zeilen, ergebnisse, fehler }
javaPruefen(quelltext, sprache)                              // → [{ zeile, text }]  (nur prüfen)
```

Die Laufzeit kennt weder React noch das DOM, und die Komponenten kennen keine Syntaxbäume. Deshalb
läuft derselbe Code im Browser **und** auf der Kommandozeile (`npm test -- java`).

**Die vier Schritte** - dieselben, die `javac` und die JVM gehen:

| Datei | Aufgabe | Entspricht |
|-------|---------|------------|
| `lexer.ts` | Text → Token | Teil von `javac` |
| `parser.ts` | Token → Syntaxbaum | Teil von `javac` |
| `pruefer.ts` | Typen, unbekannte Namen, fehlendes `return` | Teil von `javac` |
| `interpreter.ts` + `bibliothek.ts` | Ausführen | die JVM |

`pruefer.ts` läuft zusätzlich beim Tippen (400 ms nach dem letzten Tastendruck) und erzeugt die roten
Schlangenlinien im Editor - wie eine Java-IDE. Grundregel dort: **im Zweifel nichts melden**; ein
falscher Fehler wäre schlimmer als ein übersehener.

**Was nachgebaut ist,** weil der Kurs es erklärt: int-Überlauf, abschneidende `int`-Division,
`ArithmeticException` bei `/ 0`, Standardwerte von Feldern, der String-Pool (`==` vs. `equals`),
dynamische Bindung, Autoboxing, das Java-Ausgabeformat für `double` (`1.0`, `1.0E10`) und
`[I@1b6d2f1d` für Arrays ohne `Arrays.toString`. `HashSet` und `HashMap` benutzen eigene `equals`- und
`hashCode`-Methoden, `Comparator` kann `reversed()` und `thenComparing()`.

**Was fehlt:** Threads, Dateizugriff, `Scanner` (es gibt keine Tastatureingabe), Pakete über mehrere
Dateien, anonyme und innere Klassen, `try`-with-resources. Die Laufzeit sagt es, wenn etwas davon
vorkommt.

**Übungen in Java** funktionieren wie die JavaScript-Übungen: Die Tests sind Java-**Ausdrücke**, die
nach `main` im Zustand des Programms ausgewertet werden. Sichtbar sind dort die lokalen Variablen von
`main`, alle Methoden und Klassen - und `output`, die gesammelte Konsolenausgabe:

```ts
tests: [
  { name: { de: 'summe ist 5', en: 'sum is 5' }, ausdruck: 'sum', erwartet: 5 },
  { name: { de: 'isPrime(7)', en: 'isPrime(7)' }, ausdruck: 'isPrime(7)', erwartet: true },
  { name: { de: 'Ausgabe', en: 'output' }, ausdruck: 'output.contains("Ada")', erwartet: true },
]
```

Braucht ein Test `try/catch` oder eine Schleife, kommt eine unsichtbare Hilfsklasse in
`vorbereitung` dazu - sie wird hinter den Code der Lernenden gehängt.

**Geprüft wird alles zweifach:** `npm test -- java` (schnell, ohne Browser) und `npm run e2e:content`
(im Browser, zusammen mit allen anderen Kapiteln). `src/java/selftest.ts` enthält dafür über 40
Java-Programme mit genau der Ausgabe, die eine echte JVM liefern würde.

## Der Backend-Teil

Teil 8 bleibt beim Prinzip von Teil 7: Die Laufzeiten kennen kein React, die Komponenten keine Syntaxbäume.

**Spring** (`src/spring/`) steckt sich als *Erweiterung* in die Java-Laufzeit (`src/java/extension.ts`) -
im Java-Ordner selbst steht kein Wort über Spring. Der Parser bewahrt dafür Annotationen auf. Beim Start
passiert, was `SpringApplication.run` auch tut: Komponenten-Scan, Beans anlegen, Konstruktor-Parameter
nach Typ injizieren, Routen sammeln, `CommandLineRunner` ausführen. Geht etwas schief, erscheint der
Bericht von Spring Boot (`APPLICATION FAILED TO START` mit *Description* und *Action*) plus ein Hinweis
auf Deutsch bzw. Englisch.

**Nachgebaut, weil die Kapitel es erklären:** fehlende, mehrdeutige und zyklische Beans, `@Primary`,
`@Qualifier`, `List<…>`-Injektion, `@Bean`, `@Value`, `@ConfigurationProperties`, Profile, 404/405/400,
Typumwandlung von Parametern, JSON über Getter (und 500 ohne Getter), `@Valid` mit den Meldungen von
Hibernate Validator, `ResponseStatusException`, `@ResponseStatus`, `@RestControllerAdvice`,
`ProblemDetail`, Spring-Data-Repositories mit Abfragen aus Methodennamen (geprüft beim Start) und das
SQL-Log von `spring.jpa.show-sql`. **Nicht dabei:** echte Datenbanken, Transaktionen/Dirty Checking,
Security, Templates.

**Anfragen und Tests** stehen in `.http`-Notation mit einer Zeile für die erwartete Antwort:

```ts
tests: [
  { name: { de: 'PUT auf ein unbekanntes Buch → 404', en: 'PUT on an unknown book → 404' }, http: 'PUT /api/books/9\n{"title": "x"}\n→ 404' },
  { name: { de: 'Beide Rabatte sind Beans', en: 'Both discounts are beans' }, ausdruck: 'context.containsBean("noDiscount")' },
]
```

Erwartetes JSON wird „locker“ verglichen: Was dasteht, muss stimmen, zusätzliche Felder sind erlaubt.
Jeder Test startet eine frische Anwendung.

**Docker** (`src/docker/`) simuliert `docker build` (mit den Kursprojekten `todo-api` und `todo-web` als
Build-Kontext, Schicht-Cache, Multi-Stage, `.dockerignore`, Lint-Hinweisen wie hadolint und einer
`docker run`-Vorschau), `docker compose up` (Validierung wie Compose, Startreihenfolge, Healthchecks, die
`localhost`-Falle) und ein Terminal mit den Alltagsbefehlen. Die Tests der Übungen sind Funktionen über das
Ergebnis: `{ name, dockerfile: (r) => r.image!.sizeMb < 350 }`.

Die **Full-Stack-Werkstatt** (`src/course/demos/FullStack.tsx`) verbindet beides mit React: Das `fetch` der
React-App wird durch eine Brücke ersetzt, die `/api/…` an die Spring-Anwendung im selben Tab schickt - wie
der Vite-Proxy im echten Projekt.

**Geprüft wird alles zweifach:** `npm test -- backend` (ohne Browser) und `npm run e2e:content`.

## Der Datenbank-Teil

Teil 9 baut SQL **nicht** nach: [PGlite](https://pglite.dev) ist PostgreSQL 18, nach WebAssembly
übersetzt. Abfragen, Fehlermeldungen, `EXPLAIN`-Pläne und Constraints sind also die echten. Die
Datenbank (rund 3 MB komprimiert) wird erst geladen, wenn ein SQL-Editor erscheint, und läuft in einem
**Web Worker** (`src/sql/worker.ts`): Eine Abfrage, die nicht endet, friert die Seite nicht ein -
`client.ts` beendet den Worker nach 10 Sekunden und startet einen neuen. Alle Editoren einer Seite
teilen sich eine Datenbank und kommen der Reihe nach dran.

**Jeder Lauf startet frisch.** Vor jedem Skript setzt `resetDatabase` (`engine.ts`) die Sitzung zurück
(`ROLLBACK`, `DISCARD ALL`), wirft alle Schemas weg und lädt die Beispieldatenbank neu - das dauert nur
wenige Millisekunden. Lernende können also `DELETE` und `DROP` nach Belieben ausprobieren.

**Die Beispieldatenbank** (`dataset.ts`) ist ein kleiner Shop: `customers` (dieselben Kunden wie in der
Business-App aus Teil 5), `products`, `orders` und `order_items`. Sie hat absichtliche Lücken, an denen
SQL interessant wird: Kunden ohne Bestellung (LEFT JOIN), NULL in `email`, `city` und `stock`, nie
bestellte Produkte, geänderte Preise, eine stornierte Bestellung. `npm test -- sql` prüft, dass die
Tabellenliste über den Editoren zur echten Datenbank passt.

**Ausgeführt wird Anweisung für Anweisung** (`statements.ts` zerlegt das Skript) - wie `psql` mit
`ON_ERROR_STOP`: Jede Anweisung bekommt ihr eigenes Ergebnis, der erste Fehler beendet den Lauf und wird
über die Position aus PostgreSQL im Editor unterstrichen. Werte kommen als Text zurück, so wie psql sie
zeigt. Die wichtigsten Meta-Befehle von psql (`\dt`, `\d tabelle`, `\di`) beantwortet `engine.ts` aus
dem Systemkatalog.

**Die Daten neben dem Code** (`src/learning/SqlDataPanel.tsx`): Über jedem SQL-Editor stehen die
Tabellen, die im Code vorkommen, mit ihren Zeilen - bei einem JOIN beide Seiten, die benutzten Spalten
hervorgehoben. Ein Klick auf eine Tabelle blendet sie ein oder aus, „Daten ausblenden“ gilt für alle
Editoren und wird gemerkt. Die Daten kommen einmal pro Seite aus der echten Datenbank.

**Übungen** brauchen keine von Hand geschriebenen Erwartungswerte: Die Musterlösung läuft auf ihrer
eigenen frischen Datenbank, und das Ergebnis der Lernenden muss dazu passen. Stimmt es nicht, kann man
das erwartete Ergebnis aufklappen.

```ts
tests: [
  // das letzte Ergebnis des Skripts; reihenfolge: true prüft auch ORDER BY, spalten: true die Namen (AS)
  { name: { de: 'Die fünf teuersten Produkte', en: 'The five most expensive products' }, reihenfolge: true },
  // eine Prüfabfrage NACH dem Skript - für INSERT, UPDATE, DELETE und CREATE TABLE
  { name: { de: 'Die Bücher sind günstiger', en: 'The books are cheaper' }, abfrage: `SELECT name, price FROM products WHERE category = 'books'` },
]
```

**Geprüft wird alles zweifach:** `npm test -- sql` (mit PGlite in Node, ohne Browser) und
`npm run e2e:content` (im Browser über denselben Worker wie die Editoren).

## Der Claude-Code-Teil

Die Teile 10 und 11 lehren ein Werkzeug: **Claude Code**, den KI-Agenten im Terminal. Echtes Claude Code braucht
ein Konto und eine Shell - im Browser läuft deshalb ein **Simulator** (`src/claude/`), der sich wie das
Original anfühlt: Willkommensbox, Eingabe mit `>`, Werkzeugaufrufe als `⏺ Bash(npm test)`, Diffs und
der Erlaubnisdialog mit „Yes / Yes, and don't ask again / No“. Ein Modell steckt nicht dahinter: Prompts
werden Absichten zugeordnet (Projekt erklären, Tests reparieren, Branch und Pull Request, Skill oder
Subagent anlegen, Issues über MCP, `.env` lesen, eine Datei mit versteckter Anweisung zusammenfassen …),
die jeweils einige Werkzeugschritte planen. Gearbeitet wird in der ToDo-App, in deren `useTodos.ts` ein
Fehler steckt - so hat der Agentic Loop etwas zu tun. Der Simulator kennt außerdem Hooks, Deny-Regeln,
Checkpoints (`/rewind`), den Plan-Modus mit „mach weiter“, MCP-Server (`claude mcp add`), Plugins aus
einem Marketplace und den Print-Modus mit `--output-format json` und `--allowedTools`.

**Lektionen sind Daten.** Jede Lektion hat dieselbe geteilte Ansicht - links Text, Aufgaben,
Kontrollfragen und „Das Wichtigste“, rechts das Terminal, das beim Scrollen stehen bleibt. Statt drei
Dateien pro Kapitel gibt es deshalb eine Datei pro Lektion in `src/course/claude/` (Blöcke, Aufgaben,
Quiz, Kernpunkte, beide Sprachen); `ClaudeLesson.tsx` rendert sie. Titel und Lernziele stehen wie
überall in `src/course/parts/claude.ts` (Teil 10) und `claudeAdvanced.ts` (Teil 11).

**Aufgaben prüfen Ereignisse, keine Ausgaben.** Jeder Schritt der Sitzung hinterlässt Ereignisse
(`{ type: 'compacted', withInstructions: true }`, `{ type: 'skillInvoked', via: 'model' }` …). Eine
Aufgabe ist gelöst, sobald ein Ereignis zu ihrem `check` passt. Gelöste Aufgaben landen im normalen
Fortschritt (`lernpfad-uebungen`); sind alle gelöst, gilt die Lektion als abgeschlossen.

**Jede Lektion ist lösbar - das ist getestet.** `curriculum.test.ts` spielt jede Lektion im Simulator
durch, so wie Lernende sie bedienen würden, und prüft, dass am Ende alle Aufgaben gelöst sind.

**Fakten veralten schnell.** Befehle und Begriffe folgen der Doku unter code.claude.com (Stand
Oktober 2026: `/cost` ist ein Alias von `/usage`, gebündelte Skills statt „System-Skills“,
Kontextfenster 1 Mio. Tokens, für harte Verbote Deny-Regeln statt Hooks). Bei Änderungen an Claude Code
zuerst dort nachsehen.

## Der Python-Teil

- **Echtes Python:** `pyodide` ist exakt festgeschrieben, denn das mitgelieferte NumPy-Wheel passt nur zu dieser
  Version. `npm test -- wheels` meldet, wenn beides auseinanderläuft; `node scripts/update-numpy.mjs` holt das
  passende Wheel mit Prüfsumme.
- **Kein CDN:** `scripts/vite-python.ts` liefert die Laufzeit in Entwicklung und Build von der eigenen Seite aus
  (`python-<version>/`). Geladen wird sie erst beim ersten Python-Editor.
- **Jeder Lauf beginnt leer** - frischer Namensraum, leerer Ordner, fester Zufallsstart nur, wo der Code ihn setzt.
  Endlosschleifen bricht der Worker ab.
- **Das Paket `anthropic` ist ein Ersatz** (`src/python/anthropic_stub.py`): gleiche Aufrufe und gleiche Fehler wie
  beim Original, aber simulierte Antworten - ohne Schlüssel, ohne Netzwerk, ohne Kosten. Die Kapitel sagen das dazu.

## Zweisprachigkeit

- **Oberfläche:** Texte stehen in `src/i18n/messages.ts`. Der Typ des englischen Objekts wird aus dem
  deutschen abgeleitet - fehlt eine Übersetzung, meldet TypeScript einen Fehler. In Komponenten:
  `const t = useTexte()`, dann `t.ausfuehren`.
- **Code ist immer Englisch** und existiert nur einmal: `Name.code.ts` enthält für jedes `TryIt`
  Startcode, Lösung, Vorbereitung und Tests (`beispiele['id']`) sowie die statischen Codeblöcke
  (`codeBloecke`). Nur die angezeigten Testnamen sind zweisprachig (`name: { de, en }`).
- **Kapiteltext:** eine Datei pro Sprache (`Name.tsx`, `Name.en.tsx`), beide exportieren dieselbe
  Komponente und binden den Code so ein: `<TryIt id="…" {...beispiele['…']} />`. Code-Namen im
  deutschen Fließtext (z. B. in `<Code>`) sind ebenfalls die englischen.
- **Demos** (`src/course/demos/`) gibt es nur einmal; ihre Texte liegen in einem `TEXTE`-Objekt mit `de` und `en`.
- **Editor:** Die Autovervollständigung fügt englischen Code ein, ihre Erklärungen sowie Test- und
  Fehlermeldungen der Sandbox sind zweisprachig.
- Die Startsprache richtet sich nach der Browsersprache, die Auswahl wird im `localStorage` gespeichert.

## Ein Kapitel hinzufügen

1. `src/course/<part>/MeinKapitel.code.ts` mit den (englischen) Codebeispielen anlegen.
2. `MeinKapitel.tsx` (Deutsch) und `MeinKapitel.en.tsx` (Englisch) mit derselben benannten
   Export-Komponente anlegen, die den Code per `{...beispiele['id']}` einbinden
   (Vorlage: ein beliebiges vorhandenes Kapitel).
3. In `src/course/parts/<teil>.ts` eintragen - `titel`, `kurz` und `lernziele` jeweils mit `de` und `en`,
   optional `stichworte` für die Suche, dazu
   `Komponente: { de: laden(() => import('../<teil>/MeinKapitel'), 'MeinKapitel'), en: laden(() => import('../<teil>/MeinKapitel.en'), 'MeinKapitel') }`.
   Was das Kapitel voraussetzt, steht zentral in `GRUNDLAGEN` in `src/course/course.ts`.

Kursseite, Katalog, Navigation, Nummerierung und Fortschritt ergeben sich automatisch. Die `id` jedes
`TryIt` muss kursweit eindeutig sein.

**Tipps einer Übung** stehen wie Code und Tests nur einmal in der `.code.ts` (`tipps: { de: […], en: […] }`),
nicht in den beiden Kapiteldateien.

**Ein neuer Modus** (eine neue Sprache für `<TryIt>`) wird in `src/learning/modes.ts` eingetragen - die Typen
der Übungen, Playgrounds und des Selbsttests, Abzeichen, Hervorhebung und Kommentarzeichen leiten sich
davon ab. Dazu kommen nur noch der Editor selbst (`TryIt…tsx`) und seine Prüfung in `src/selftest/checks.ts`.

Für ein **Java-Kapitel** zusätzlich: im `.code.ts` den Tag `java\`…\`` statt `js\`…\`` verwenden und an
jedes `<TryIt>` ein `modus="java"` schreiben - daran erkennen beide Selbsttests, welche Sprache
ausgeführt werden soll. Beispiele, die absichtlich einen Fehler zeigen, kommen mit Begründung in
`JAVA_ERWARTETE_FEHLER` (`src/java/contents.ts`).

Für ein **TypeScript-Kapitel** (Teil 2) an jedes `<TryIt>` ein `modus="ts"` schreiben. Beispiele
müssen dann ohne Typfehler kompilieren; eines, das absichtlich einen Typfehler zeigt, kommt mit
Begründung in `ERWARTETE_FEHLER` (`src/selftest/checks.ts`).

Für ein Kapitel aus **Teil 8** an jedes `<TryIt>` `modus="spring"`, `"dockerfile"` oder `"compose"` schreiben.
Im `.code.ts` gehören zu einem Spring-Beispiel optional `properties` und `requests` (`.http`-Notation), zu einem
Dockerfile `project` (`'spring'` oder `'react'`) und `ignore` (die `.dockerignore`). Beispiele, die absichtlich
nicht starten, stehen mit Begründung in `SPRING_EXPECTED_FAILURES` (`src/spring/contents.ts`) bzw.
`DOCKER_EXPECTED_FAILURES` (`src/docker/contents.ts`).

Für ein Kapitel aus **Teil 9** an jedes `<TryIt>` `modus="sql"` schreiben und im `.code.ts` den Tag
`sql\`…\`` verwenden. Beispiele, die absichtlich einen Fehler zeigen, stehen mit Begründung in
`SQL_EXPECTED_FAILURES` (`src/sql/check.ts`).

Für ein Kapitel aus **Teil 13** an jedes `<TryIt>` `mode="python"` schreiben und im `.code.ts` den Tag `python\`…\``
verwenden. `npm test -- python` führt alle Beispiele aus.

Ein **neuer Kurs** braucht außerdem ein Bild in `src/components/courseArtShapes.tsx` und bei mehr als fünf Kapiteln Einheiten in `src/course/units.ts`.
