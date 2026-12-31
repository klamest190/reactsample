import { python } from '../../learning/source'
import type { UebungsSammlung } from './types'

/**
 * Extra exercises for part 13 (Python & AI) - graded per chapter:
 * predict -> find the bug -> complete or write freely.
 *
 * Tests are Python expressions, evaluated after the program (src/python/runner.py).
 */

const t = <T>(de: T, en: T) => ({ de, en })

export const exercises: UebungsSammlung = {
  'python-start': [
    {
      id: 'python-start-vorhersage-block',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Welche Zeile gehört dazu?', 'Which line belongs to it?'),
      frage: t('Was gibt das Programm aus?', 'What does the program print?'),
      code: python`
        rain = False
        if rain:
            print("A")
            print("B")
        print("C")
      `,
      antworten: ['A\nB\nC', 'B\nC', 'C', 'A'],
      richtig: 2,
      erklaerung: t('`"A"` und `"B"` sind eingerückt und gehören zum `if`. Nur `print("C")` steht außerhalb.', '`"A"` and `"B"` are indented and belong to the `if`. Only `print("C")` is outside.'),
    },
    {
      id: 'python-start-fehler-syntax',
      stufe: 'fehler',
      titel: t('Drei Tippfehler', 'Three typos'),
      task: t('Das Programm startet nicht. Lies die Fehlermeldung, behebe den Fehler und starte erneut - bis `Total: 30` erscheint.', 'The program does not start. Read the error message, fix the error and run it again - until `Total: 30` appears.'),
      mode: 'python',
      code: python`
        price = 10
        amount = 3
        if amount > 0
          total = price * Amount
        print("Total:" total)
      `,
      solution: python`
        price = 10
        amount = 3
        if amount > 0:
            total = price * amount
        print("Total:", total)
      `,
      tests: [{ name: t('Gibt Total: 30 aus', 'Prints Total: 30'), expression: 'output.strip()', expected: 'Total: 30' }],
      hints: t(
        ['Eine Zeile mit `if` endet mit einem Doppelpunkt.', 'Groß- und Kleinschreibung zählt: `amount` und `Amount` sind zwei Namen.', 'Zwischen zwei Argumenten von `print` steht ein Komma.'],
        ['A line with `if` ends with a colon.', 'Upper and lower case matter: `amount` and `Amount` are two names.', 'Two arguments of `print` are separated by a comma.'],
      ),
    },
  ],
  'python-variablen': [
    {
      id: 'python-variablen-vorhersage-rechnen',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Teilen auf drei Arten', 'Three ways to divide'),
      frage: t('Was gibt das Programm aus?', 'What does the program print?'),
      code: python`
        print(9 / 3, 9 // 2, 9 % 2)
      `,
      antworten: ['3 4 1', '3.0 4 1', '3.0 4.5 1', '3 4.5 0'],
      richtig: 1,
      erklaerung: t('`/` liefert immer einen `float`, auch wenn die Teilung aufgeht. `//` rundet ab, `%` ist der Rest.', '`/` always returns a `float`, even if there is no remainder. `//` rounds down, `%` is the remainder.'),
    },
    {
      id: 'python-variablen-ergaenzen-email',
      stufe: 'ergaenzen',
      titel: t('Eine E-Mail-Adresse zerlegen', 'Taking an email address apart'),
      task: t('Hole aus `email` den **Benutzernamen** (vor dem @) und die **Endung** (nach dem letzten Punkt), beide in Kleinbuchstaben.', 'Get the **user name** (before the @) and the **ending** (after the last dot) from `email`, both in lower case.'),
      mode: 'python',
      code: python`
        email = "  Ada.Lovelace@Example.COM "
        user = None
        ending = None
      `,
      solution: python`
        email = "  Ada.Lovelace@Example.COM "
        clean = email.strip().lower()
        user = clean.split("@")[0]
        ending = clean.split(".")[-1]
      `,
      tests: [
        { name: t('user stimmt', 'user is right'), expression: 'user', expected: 'ada.lovelace' },
        { name: t('ending stimmt', 'ending is right'), expression: 'ending', expected: 'com' },
      ],
      hints: t(
        ['Räume zuerst auf: `email.strip().lower()`.', '`split("@")` liefert zwei Teile, der erste hat den Index 0.', 'Der letzte Teil nach `split(".")` hat den Index `-1`.'],
        ['Clean up first: `email.strip().lower()`.', '`split("@")` returns two parts, the first has index 0.', 'The last part after `split(".")` has index `-1`.'],
      ),
    },
  ],
  'python-kontrollfluss': [
    {
      id: 'python-kontrollfluss-vorhersage-range',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Zählen mit Schrittweite', 'Counting in steps'),
      frage: t('Was gibt das Programm aus?', 'What does the program print?'),
      code: python`
        total = 0
        for i in range(1, 8, 3):
            total += i
        print(total)
      `,
      antworten: ['12', '5', '28', '15'],
      richtig: 0,
      erklaerung: t('`range(1, 8, 3)` liefert 1, 4 und 7. Zusammen sind das 12.', '`range(1, 8, 3)` gives 1, 4 and 7. Together that is 12.'),
    },
    {
      id: 'python-kontrollfluss-frei-fizzbuzz',
      stufe: 'frei',
      titel: t('FizzBuzz', 'FizzBuzz'),
      task: t('Schreibe `fizzbuzz(n)`. Die Funktion liefert eine **Liste von Texten** für die Zahlen 1 bis n: `"Fizz"` bei Vielfachen von 3, `"Buzz"` bei Vielfachen von 5, `"FizzBuzz"` bei beidem, sonst die Zahl als Text.', 'Write `fizzbuzz(n)`. It returns a **list of texts** for the numbers 1 to n: `"Fizz"` for multiples of 3, `"Buzz"` for multiples of 5, `"FizzBuzz"` for both, otherwise the number as text.'),
      mode: 'python',
      code: python`
        def fizzbuzz(n):
            return []
      `,
      solution: python`
        def fizzbuzz(n):
            result = []
            for i in range(1, n + 1):
                word = ""
                if i % 3 == 0:
                    word += "Fizz"
                if i % 5 == 0:
                    word += "Buzz"
                result.append(word or str(i))
            return result
      `,
      tests: [
        { name: t('Die ersten fünf', 'The first five'), expression: 'fizzbuzz(5)', expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
        { name: t('15 ist FizzBuzz', '15 is FizzBuzz'), expression: 'fizzbuzz(15)[-1]', expected: 'FizzBuzz' },
        { name: t('Genau n Einträge', 'Exactly n entries'), expression: 'len(fizzbuzz(20))', expected: 20 },
      ],
      hints: t(
        ['`range(1, n + 1)` schließt n mit ein.', 'Durch 3 teilbar heißt `i % 3 == 0`.', 'Bau das Wort Stück für Stück auf. Ein leerer Text zählt als falsch: `word or str(i)`.'],
        ['`range(1, n + 1)` includes n.', 'Divisible by 3 means `i % 3 == 0`.', 'Build the word piece by piece. An empty text counts as false: `word or str(i)`.'],
      ),
    },
  ],
  'python-funktionen': [
    {
      id: 'python-funktionen-vorhersage-default',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Der geteilte Standardwert', 'The shared default value'),
      frage: t('Was gibt die letzte Zeile aus?', 'What does the last line print?'),
      code: python`
        def remember(x, seen=[]):
            seen.append(x)
            return len(seen)

        remember("a")
        remember("b")
        print(remember("c"))
      `,
      antworten: ['1', '2', '3', '0'],
      richtig: 2,
      erklaerung: t('Die Liste entsteht einmal bei `def`. Alle drei Aufrufe hängen an dieselbe an.', 'The list is created once at `def`. All three calls append to the same one.'),
    },
    {
      id: 'python-funktionen-fehler-return',
      stufe: 'fehler',
      titel: t('Zu früh fertig', 'Finished too early'),
      task: t('`count_long(words, limit)` soll zählen, wie viele Wörter **länger** als `limit` sind. Das Ergebnis ist immer 0 oder 1. Finde den Fehler.', '`count_long(words, limit)` should count how many words are **longer** than `limit`. The result is always 0 or 1. Find the mistake.'),
      mode: 'python',
      code: python`
        def count_long(words, limit=4):
            count = 0
            for word in words:
                if len(word) > limit:
                    count += 1
                return count

        print(count_long(["model", "data", "training", "token"]))
      `,
      solution: python`
        def count_long(words, limit=4):
            count = 0
            for word in words:
                if len(word) > limit:
                    count += 1
            return count

        print(count_long(["model", "data", "training", "token"]))
      `,
      tests: [
        { name: t('Zählt alle langen Wörter', 'Counts all long words'), expression: 'count_long(["model", "data", "training", "token"])', expected: 3 },
        { name: t('Eine leere Liste ergibt 0', 'An empty list gives 0'), expression: 'count_long([])', expected: 0 },
      ],
      hints: t(['Wie oft läuft die Schleife wirklich? Gib `word` in jeder Runde aus.', 'Die Einrückung entscheidet, ob `return` **in** oder **nach** der Schleife steht.'], ['How often does the loop really run? Print `word` in every round.', 'The indentation decides whether `return` is **inside** or **after** the loop.']),
    },
  ],
  'python-listen': [
    {
      id: 'python-listen-vorhersage-slicing',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Ausschnitt und Comprehension', 'Slice and comprehension'),
      frage: t('Was gibt das Programm aus?', 'What does the program print?'),
      code: python`
        numbers = [5, 2, 8, 1, 9]
        print([n * 10 for n in numbers[1:4] if n > 1])
      `,
      antworten: ['[50, 20, 80]', '[20, 80]', '[20, 80, 10]', '[2, 8]'],
      richtig: 1,
      erklaerung: t('`numbers[1:4]` ist `[2, 8, 1]`. Die 1 fällt durch den Filter, der Rest wird mal 10 genommen.', '`numbers[1:4]` is `[2, 8, 1]`. The filter drops the 1, the rest is multiplied by 10.'),
    },
    {
      id: 'python-listen-frei-top',
      stufe: 'frei',
      titel: t('Die besten Ergebnisse', 'The best results'),
      task: t('Schreibe `top(results, n=3)`. `results` ist eine Liste von Tupeln `(name, score)`. Geliefert werden nur die **Namen** der n besten, der beste zuerst. Die übergebene Liste darf sich nicht ändern.', 'Write `top(results, n=3)`. `results` is a list of tuples `(name, score)`. Return only the **names** of the n best, the best first. The list passed in must not change.'),
      mode: 'python',
      code: python`
        def top(results, n=3):
            return []

        results = [("Ada", 81), ("Bob", 64), ("Cleo", 92), ("Dan", 77)]
        print(top(results))
      `,
      solution: python`
        def top(results, n=3):
            ranking = sorted(results, key=lambda r: r[1], reverse=True)
            return [name for name, score in ranking[:n]]

        results = [("Ada", 81), ("Bob", 64), ("Cleo", 92), ("Dan", 77)]
        print(top(results))
      `,
      tests: [
        { name: t('Die besten drei', 'The best three'), expression: 'top([("Ada", 81), ("Bob", 64), ("Cleo", 92), ("Dan", 77)])', expected: ['Cleo', 'Ada', 'Dan'] },
        { name: t('Mit n=1', 'With n=1'), expression: 'top([("Ada", 81), ("Bob", 94)], n=1)', expected: ['Bob'] },
        { name: t('Das Original bleibt unverändert', 'The original stays unchanged'), expression: '(lambda r: (top(r), r)[1])([("a", 1), ("b", 2)])', expected: [['a', 1], ['b', 2]] },
      ],
      hints: t(
        ['`sorted()` liefert eine neue Liste, `.sort()` würde das Original ändern.', 'Sortiert wird nach dem zweiten Wert: `key=lambda r: r[1], reverse=True`.', '`[:n]` nimmt die ersten n.'],
        ['`sorted()` returns a new list, `.sort()` would change the original.', 'Sort by the second value: `key=lambda r: r[1], reverse=True`.', '`[:n]` takes the first n.'],
      ),
    },
  ],
  'python-dicts': [
    {
      id: 'python-dicts-fehler-keyerror',
      stufe: 'fehler',
      titel: t('Wenn das Feld fehlt', 'When the field is missing'),
      task: t('Nicht jeder Datensatz hat ein `score`. Das Programm soll fehlende Werte als **0** zählen, statt abzustürzen.', 'Not every record has a `score`. The program should count missing values as **0** instead of crashing.'),
      mode: 'python',
      code: python`
        def total_score(records):
            return sum(r["score"] for r in records)

        print(total_score([{"score": 3}, {"name": "Ada"}, {"score": 4}]))
      `,
      solution: python`
        def total_score(records):
            return sum(r.get("score", 0) for r in records)

        print(total_score([{"score": 3}, {"name": "Ada"}, {"score": 4}]))
      `,
      tests: [
        { name: t('Fehlende Werte zählen als 0', 'Missing values count as 0'), expression: 'total_score([{"score": 3}, {"name": "Ada"}, {"score": 4}])', expected: 7 },
        { name: t('Leere Liste', 'Empty list'), expression: 'total_score([])', expected: 0 },
      ],
      hints: t(['`r["score"]` verlangt den Schlüssel.', '`get` nimmt einen Ersatzwert als zweites Argument.'], ['`r["score"]` insists on the key.', '`get` takes a fallback as its second argument.']),
    },
    {
      id: 'python-dicts-frei-vokabular',
      stufe: 'frei',
      titel: t('Ein Vokabular aufbauen', 'Building a vocabulary'),
      task: t('Schreibe `vocabulary(texts, size)`: ein Dictionary mit den `size` **häufigsten** Wörtern (kleingeschrieben) und ihrer Nummer ab 0. Das häufigste Wort bekommt die 0. Bei Gleichstand entscheidet das Alphabet.', 'Write `vocabulary(texts, size)`: a dictionary with the `size` **most frequent** words (in lower case) and their number starting at 0. The most frequent word gets 0. Ties are decided alphabetically.'),
      mode: 'python',
      code: python`
        def vocabulary(texts, size):
            return {}

        print(vocabulary(["the cat", "The dog and the bird"], 3))
      `,
      solution: python`
        from collections import Counter

        def vocabulary(texts, size):
            counts = Counter(word for text in texts for word in text.lower().split())
            ranking = sorted(counts, key=lambda word: (-counts[word], word))
            return {word: number for number, word in enumerate(ranking[:size])}

        print(vocabulary(["the cat", "The dog and the bird"], 3))
      `,
      tests: [
        { name: t('Häufigstes zuerst, dann alphabetisch', 'Most frequent first, then alphabetical'), expression: 'vocabulary(["the cat", "The dog and the bird"], 3)', expected: { the: 0, and: 1, bird: 2 } },
        { name: t('Weniger Wörter als size', 'Fewer words than size'), expression: 'vocabulary(["b a b"], 10)', expected: { b: 0, a: 1 } },
      ],
      hints: t(
        ['Zähle zuerst alle Wörter mit `Counter`.', 'Sortiere nach zwei Kriterien mit einem Tupel: `key=lambda word: (-counts[word], word)`.', '`enumerate(ranking[:size])` liefert Nummer und Wort.'],
        ['First count all words with `Counter`.', 'Sort by two criteria with a tuple: `key=lambda word: (-counts[word], word)`.', '`enumerate(ranking[:size])` gives you number and word.'],
      ),
    },
  ],
  'python-klassen': [
    {
      id: 'python-klassen-fehler-self',
      stufe: 'fehler',
      titel: t('Das vergessene self', 'The forgotten self'),
      task: t('Das Konto soll Einzahlungen zählen, bricht aber ab. Es sind **zwei** Stellen falsch.', 'The account should add up deposits, but it fails. **Two** places are wrong.'),
      mode: 'python',
      code: python`
        class Account:
            def __init__(self, owner):
                self.owner = owner
                balance = 0

            def deposit(amount):
                self.balance += amount

        account = Account("Ada")
        account.deposit(50)
        account.deposit(25)
        print(account.balance)
      `,
      solution: python`
        class Account:
            def __init__(self, owner):
                self.owner = owner
                self.balance = 0

            def deposit(self, amount):
                self.balance += amount

        account = Account("Ada")
        account.deposit(50)
        account.deposit(25)
        print(account.balance)
      `,
      tests: [
        { name: t('Der Kontostand ist 75', 'The balance is 75'), expression: 'account.balance', expected: 75 },
        { name: t('Ein neues Konto startet bei 0', 'A new account starts at 0'), expression: 'Account("Bob").balance', expected: 0 },
      ],
      hints: t(['Jede Methode braucht `self` als ersten Parameter.', '`balance = 0` ist nur eine lokale Variable und verschwindet nach `__init__`.'], ['Every method needs `self` as its first parameter.', '`balance = 0` is only a local variable and disappears after `__init__`.']),
    },
    {
      id: 'python-klassen-ergaenzen-dataclass',
      stufe: 'ergaenzen',
      titel: t('Ein Experiment festhalten', 'Recording an experiment'),
      task: t('Mach aus `Run` eine **Dataclass** mit `name` (str), `losses` (Liste, anfangs leer) und der Methode `best()`, die den kleinsten Verlust liefert - oder `None`, wenn es noch keinen gibt.', 'Turn `Run` into a **dataclass** with `name` (str), `losses` (a list, empty at first) and the method `best()`, which returns the smallest loss - or `None` if there is none yet.'),
      mode: 'python',
      code: python`
        from dataclasses import dataclass, field

        class Run:
            pass
      `,
      solution: python`
        from dataclasses import dataclass, field

        @dataclass
        class Run:
            name: str
            losses: list[float] = field(default_factory=list)

            def best(self):
                return min(self.losses) if self.losses else None
      `,
      tests: [
        { name: t('Ausgabe wie bei Dataclasses', 'Printed like a dataclass'), expression: 'repr(Run("a"))', expected: "Run(name='a', losses=[])" },
        { name: t('best liefert den kleinsten Wert', 'best returns the smallest value'), expression: 'Run("a", [0.5, 0.2, 0.3]).best()', expected: 0.2 },
        { name: t('Ohne Werte: None', 'Without values: None'), expression: 'Run("a").best() is None' },
        { name: t('Jeder Lauf hat eine eigene Liste', 'Every run has its own list'), expression: 'Run("a").losses is not Run("b").losses' },
      ],
      hints: t(['`@dataclass` steht direkt über `class`.', 'Felder schreibt man mit Typ: `name: str`.', 'Für die Liste: `losses: list[float] = field(default_factory=list)`.'], ['`@dataclass` goes right above `class`.', 'Fields are written with a type: `name: str`.', 'For the list: `losses: list[float] = field(default_factory=list)`.']),
    },
  ],
  'python-dateien': [
    {
      id: 'python-dateien-vorhersage-finally',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Der Weg durch try', 'The path through try'),
      frage: t('Was gibt das Programm aus?', 'What does the program print?'),
      code: python`
        try:
            print("A")
            int("x")
            print("B")
        except ValueError:
            print("C")
        finally:
            print("D")
      `,
      antworten: ['A\nB\nC\nD', 'A\nC\nD', 'A\nC', 'C\nD'],
      richtig: 1,
      erklaerung: t('`int("x")` löst den Fehler aus, `"B"` wird übersprungen. `finally` läuft immer.', '`int("x")` raises the error, `"B"` is skipped. `finally` always runs.'),
    },
    {
      id: 'python-dateien-frei-csv',
      stufe: 'frei',
      titel: t('Umsatz pro Kategorie', 'Revenue per category'),
      task: t('In `orders.csv` stehen `category`, `price` und `quantity`. Schreibe `revenue(path)`: ein Dictionary mit dem Umsatz pro Kategorie, auf zwei Stellen gerundet.', '`orders.csv` holds `category`, `price` and `quantity`. Write `revenue(path)`: a dictionary with the revenue per category, rounded to two decimals.'),
      mode: 'python',
      setup: python`
        with open("orders.csv", "w") as _file:
            _file.write("category,price,quantity\nbooks,12.50,2\nmusic,9.99,1\nbooks,5.00,3\n")
      `,
      code: python`
        import csv

        def revenue(path):
            return {}

        print(revenue("orders.csv"))
      `,
      solution: python`
        import csv

        def revenue(path):
            totals = {}
            with open(path, newline="") as file:
                for row in csv.DictReader(file):
                    amount = float(row["price"]) * int(row["quantity"])
                    totals[row["category"]] = totals.get(row["category"], 0) + amount
            return {category: round(total, 2) for category, total in totals.items()}

        print(revenue("orders.csv"))
      `,
      tests: [{ name: t('Umsätze stimmen', 'The revenue is right'), expression: 'revenue("orders.csv")', expected: { books: 40, music: 9.99 } }],
      hints: t(['`csv.DictReader(file)` liefert pro Zeile ein Dictionary.', 'Alle Werte sind Text: `float(row["price"]) * int(row["quantity"])`.', 'Aufsummieren mit `totals.get(category, 0) + amount`.'], ['`csv.DictReader(file)` returns one dictionary per row.', 'All values are text: `float(row["price"]) * int(row["quantity"])`.', 'Add up with `totals.get(category, 0) + amount`.']),
    },
  ],
  'python-numpy': [
    {
      id: 'python-numpy-vorhersage-axis',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Welche Achse verschwindet?', 'Which axis disappears?'),
      frage: t('Was gibt das Programm aus?', 'What does the program print?'),
      code: python`
        import numpy as np

        a = np.array([[1, 2, 3],
                      [4, 5, 6]])
        print(a.sum(axis=0))
      `,
      antworten: ['[ 6 15]', '[5 7 9]', '21', '[1 2 3]'],
      richtig: 1,
      erklaerung: t('Achse 0 sind die Zeilen. Sie werden zusammengezählt, übrig bleibt ein Wert pro Spalte.', 'Axis 0 is the rows. They are added up, which leaves one value per column.'),
    },
    {
      id: 'python-numpy-fehler-shape',
      stufe: 'fehler',
      titel: t('Die Shapes passen nicht', 'The shapes do not match'),
      task: t('Jede **Zeile** soll durch ihre eigene Summe geteilt werden, damit sie zusammen 1 ergibt. NumPy beschwert sich über die Shapes. Behebe das.', 'Every **row** should be divided by its own sum so that it adds up to 1. NumPy complains about the shapes. Fix it.'),
      mode: 'python',
      code: python`
        import numpy as np

        counts = np.array([[2.0, 2.0, 4.0],
                           [1.0, 3.0, 1.0]])
        shares = counts / counts.sum(axis=1)
        print(shares)
      `,
      solution: python`
        import numpy as np

        counts = np.array([[2.0, 2.0, 4.0],
                           [1.0, 3.0, 1.0]])
        shares = counts / counts.sum(axis=1, keepdims=True)
        print(shares)
      `,
      tests: [{ name: t('Anteile pro Zeile', 'Shares per row'), expression: 'shares', expected: [[0.25, 0.25, 0.5], [0.2, 0.6, 0.2]] }],
      hints: t(['Gib `counts.sum(axis=1).shape` aus: `(2,)` passt nicht zu `(2, 3)`.', 'Du brauchst `(2, 1)`. Das liefert `keepdims=True`.'], ['Print `counts.sum(axis=1).shape`: `(2,)` does not fit `(2, 3)`.', 'You need `(2, 1)`. That is what `keepdims=True` gives you.']),
    },
  ],
  'python-daten': [
    {
      id: 'python-daten-ergaenzen-onehot',
      stufe: 'ergaenzen',
      titel: t('One-Hot selbst gebaut', 'One-hot built by hand'),
      task: t('Schreibe `one_hot(values, categories)`: pro Wert eine Liste aus 0 und 1. Ein **unbekannter** Wert ergibt lauter Nullen.', 'Write `one_hot(values, categories)`: one list of 0s and 1s per value. An **unknown** value gives all zeros.'),
      mode: 'python',
      code: python`
        def one_hot(values, categories):
            return []

        print(one_hot(["red", "blue"], ["blue", "green", "red"]))
      `,
      solution: python`
        def one_hot(values, categories):
            return [[1 if value == c else 0 for c in categories] for value in values]

        print(one_hot(["red", "blue"], ["blue", "green", "red"]))
      `,
      tests: [
        { name: t('Bekannte Werte', 'Known values'), expression: 'one_hot(["red", "blue"], ["blue", "green", "red"])', expected: [[0, 0, 1], [1, 0, 0]] },
        { name: t('Unbekannter Wert', 'Unknown value'), expression: 'one_hot(["pink"], ["blue", "red"])', expected: [[0, 0]] },
      ],
      hints: t(['Außen eine Comprehension über `values`, innen eine über `categories`.', '`1 if value == c else 0`'], ['A comprehension over `values` outside, one over `categories` inside.', '`1 if value == c else 0`']),
    },
    {
      id: 'python-daten-vorhersage-leakage',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Wo sickert etwas durch?', 'Where does something leak?'),
      frage: t('Was ist an diesem Ablauf falsch?', 'What is wrong with this process?'),
      code: python`
        import numpy as np

        X = np.array([[1.0], [2.0], [3.0], [100.0]])
        X = (X - X.mean(axis=0)) / X.std(axis=0)
        X_train, X_test = X[:3], X[3:]
      `,
      antworten: t(
        ['Nichts, so ist es üblich', 'Mittelwert und Streuung enthalten schon die Testdaten', 'Die Testdaten sind zu klein', 'X.std braucht keine Achse'],
        ['Nothing, this is common practice', 'Mean and spread already include the test data', 'The test data is too small', 'X.std needs no axis'],
      ),
      richtig: 1,
      erklaerung: t('Erst aufteilen, dann skalieren. Hier verrät der Ausreißer 100 dem Training etwas über den Test.', 'Split first, then scale. Here the outlier 100 tells the training something about the test.'),
    },
  ],
  'python-ml': [
    {
      id: 'python-ml-ergaenzen-metriken',
      stufe: 'ergaenzen',
      titel: t('Precision und Recall', 'Precision and recall'),
      task: t('Schreibe `metrics(truth, prediction)` für Listen aus 0 und 1. Geliefert wird ein Tupel `(precision, recall)`. Ist ein Nenner 0, ist auch der Wert 0.', 'Write `metrics(truth, prediction)` for lists of 0s and 1s. It returns a tuple `(precision, recall)`. If a denominator is 0, the value is 0 as well.'),
      mode: 'python',
      code: python`
        def metrics(truth, prediction):
            hits = 0   # predicted 1 and really 1
            return 0, 0

        print(metrics([1, 1, 0, 0], [1, 0, 1, 0]))
      `,
      solution: python`
        def metrics(truth, prediction):
            hits = sum(1 for t, p in zip(truth, prediction) if t == p == 1)
            precision = hits / sum(prediction) if sum(prediction) else 0
            recall = hits / sum(truth) if sum(truth) else 0
            return precision, recall

        print(metrics([1, 1, 0, 0], [1, 0, 1, 0]))
      `,
      tests: [
        { name: t('Halb und halb', 'Half and half'), expression: 'metrics([1, 1, 0, 0], [1, 0, 1, 0])', expected: [0.5, 0.5] },
        { name: t('Zu viele Alarme', 'Too many alarms'), expression: 'metrics([1, 0, 0, 0], [1, 1, 1, 1])', expected: [0.25, 1] },
        { name: t('Nie Alarm', 'Never an alarm'), expression: 'metrics([1, 0], [0, 0])', expected: [0, 0] },
      ],
      hints: t(['Treffer: Paare aus `zip(truth, prediction)`, bei denen beides 1 ist.', 'Precision teilt durch die Zahl der **Alarme**, Recall durch die Zahl der **echten Fälle**.'], ['Hits: pairs from `zip(truth, prediction)` where both are 1.', 'Precision divides by the number of **alarms**, recall by the number of **real cases**.']),
    },
    {
      id: 'python-ml-frei-knn',
      stufe: 'frei',
      titel: t('Der nächste Nachbar', 'The nearest neighbor'),
      task: t('Schreibe `nearest(X, y, sample)` ohne Schleife: Es liefert das Label der Zeile von `X`, die `sample` am nächsten liegt.', 'Write `nearest(X, y, sample)` without a loop: it returns the label of the row of `X` that is closest to `sample`.'),
      mode: 'python',
      code: python`
        import numpy as np

        def nearest(X, y, sample):
            return None
      `,
      solution: python`
        import numpy as np

        def nearest(X, y, sample):
            distances = np.linalg.norm(X - sample, axis=1)
            return y[np.argmin(distances)]
      `,
      tests: [
        { name: t('Findet den nächsten Punkt', 'Finds the closest point'), expression: 'nearest(np.array([[0.0, 0.0], [5.0, 5.0]]), ["a", "b"], np.array([4.0, 4.0]))', expected: 'b' },
        { name: t('Auch auf der anderen Seite', 'On the other side too'), expression: 'nearest(np.array([[0.0, 0.0], [5.0, 5.0]]), ["a", "b"], np.array([-9.0, 1.0]))', expected: 'a' },
      ],
      hints: t(['`X - sample` zieht den Punkt von jeder Zeile ab (Broadcasting).', '`np.linalg.norm(…, axis=1)` liefert einen Abstand pro Zeile, `np.argmin` die Position des kleinsten.'], ['`X - sample` subtracts the point from every row (broadcasting).', '`np.linalg.norm(…, axis=1)` returns one distance per row, `np.argmin` the position of the smallest.']),
    },
  ],
  'python-netz': [
    {
      id: 'python-netz-ergaenzen-parameter',
      stufe: 'ergaenzen',
      titel: t('Parameter zählen', 'Counting parameters'),
      task: t('`parameters([2, 16, 3])` soll für ein Netz mit diesen Schichtgrößen die Zahl aller **Gewichte und Bias-Werte** liefern. Zwischen zwei Schichten mit a und b Neuronen sind das `a * b + b`.', '`parameters([2, 16, 3])` should return the number of all **weights and biases** for a network with these layer sizes. Between two layers with a and b neurons there are `a * b + b`.'),
      mode: 'python',
      code: python`
        def parameters(layers):
            return 0

        print(parameters([2, 16, 3]))
      `,
      solution: python`
        def parameters(layers):
            return sum(a * b + b for a, b in zip(layers, layers[1:]))

        print(parameters([2, 16, 3]))
      `,
      tests: [
        { name: t('Das Netz aus dem Kapitel: 99', 'The network from the chapter: 99'), expression: 'parameters([2, 16, 3])', expected: 99 },
        { name: t('Ziffernerkennung', 'Digit recognition'), expression: 'parameters([784, 128, 10])', expected: 101770 },
      ],
      hints: t(['Nachbarn bekommst du mit `zip(layers, layers[1:])`.', 'Addiere für jedes Paar `a * b + b`.'], ['`zip(layers, layers[1:])` gives you neighbors.', 'Add up `a * b + b` for every pair.']),
    },
    {
      id: 'python-netz-vorhersage-relu',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Ein Neuron von Hand', 'A neuron by hand'),
      frage: t('Was gibt das Programm aus?', 'What does the program print?'),
      code: python`
        inputs = [2, 3]
        weights = [1, -2]
        bias = 1
        z = sum(i * w for i, w in zip(inputs, weights)) + bias
        print(z, max(0, z))
      `,
      antworten: ['-3 0', '-3 -3', '5 5', '-4 0'],
      richtig: 0,
      erklaerung: t('2·1 + 3·(-2) + 1 = -3. ReLU macht aus allem Negativen eine 0.', '2·1 + 3·(-2) + 1 = -3. ReLU turns everything negative into 0.'),
    },
  ],
  'python-sprachmodelle': [
    {
      id: 'python-sprachmodelle-frei-kosinus',
      stufe: 'frei',
      titel: t('Kosinus-Ähnlichkeit', 'Cosine similarity'),
      task: t('Schreibe `cosine(a, b)` für zwei gleich lange **Listen**, ohne NumPy: Skalarprodukt geteilt durch das Produkt der Längen. Ist ein Vektor lauter Nullen, ist das Ergebnis 0.', 'Write `cosine(a, b)` for two **lists** of the same length, without NumPy: the dot product divided by the product of the lengths. If one vector is all zeros, the result is 0.'),
      mode: 'python',
      code: python`
        from math import sqrt

        def cosine(a, b):
            return 0
      `,
      solution: python`
        from math import sqrt

        def cosine(a, b):
            dot = sum(x * y for x, y in zip(a, b))
            lengths = sqrt(sum(x * x for x in a)) * sqrt(sum(y * y for y in b))
            return dot / lengths if lengths else 0
      `,
      tests: [
        { name: t('Gleiche Richtung: 1', 'Same direction: 1'), expression: 'cosine([1, 2], [10, 20])', expected: 1 },
        { name: t('Rechter Winkel: 0', 'Right angle: 0'), expression: 'cosine([1, 0], [0, 5])', expected: 0 },
        { name: t('Entgegengesetzt: -1', 'Opposite: -1'), expression: 'cosine([1, 1], [-2, -2])', expected: -1 },
        { name: t('Nullvektor', 'Zero vector'), expression: 'cosine([0, 0], [1, 2])', expected: 0 },
      ],
      hints: t(['Skalarprodukt: `sum(x * y for x, y in zip(a, b))`.', 'Länge eines Vektors: Wurzel aus der Summe der Quadrate.'], ['Dot product: `sum(x * y for x, y in zip(a, b))`.', 'Length of a vector: the square root of the sum of squares.']),
    },
    {
      id: 'python-sprachmodelle-vorhersage-gierig',
      stufe: 'vorhersage',
      hervorhebung: 'python',
      titel: t('Immer das Wahrscheinlichste', 'Always the most likely'),
      frage: t('Dieses Modell nimmt immer das häufigste nächste Wort. Was schreibt es?', 'This model always takes the most frequent next word. What does it write?'),
      code: python`
        from collections import Counter

        words = "a b a c a b".split()
        word, text = "a", ["a"]
        for _ in range(3):
            options = Counter(y for x, y in zip(words, words[1:]) if x == word)
            word = options.most_common(1)[0][0]
            text.append(word)
        print(" ".join(text))
      `,
      antworten: ['a c a c', 'a b a b', 'a b a c', 'a a a a'],
      richtig: 1,
      erklaerung: t('Auf `a` folgt zweimal `b` und einmal `c`, auf `b` immer `a`. Ohne Zufall dreht sich der Text im Kreis - deshalb zieht man mit Temperatur.', '`a` is followed by `b` twice and by `c` once, `b` always by `a`. Without randomness the text goes round in circles - that is why models draw with a temperature.'),
    },
  ],
  'python-llm-api': [
    {
      id: 'python-llm-api-fehler-block',
      stufe: 'fehler',
      titel: t('Der falsche Block', 'The wrong block'),
      task: t('Das Programm greift auf den **ersten** Block zu und stürzt ab, weil dort Gedanken stehen und kein Text. Gib den Text der Antwort zuverlässig aus.', 'The program uses the **first** block and crashes, because it holds thoughts and not text. Make it print the text of the answer reliably.'),
      mode: 'python',
      code: python`
        import anthropic

        client = anthropic.Anthropic()
        response = client.messages.create(
            model="claude-opus-5-6",
            max_tokens=1000,
            system="Answer in one sentence.",
            messages=[{"role": "user", "content": "What is the capital of France?"}],
        )
        answer = response.content[0].text
        print(answer)
      `,
      solution: python`
        import anthropic

        client = anthropic.Anthropic()
        response = client.messages.create(
            model="claude-opus-5-6",
            max_tokens=1000,
            system="Answer in one sentence.",
            messages=[{"role": "user", "content": "What is the capital of France?"}],
        )
        answer = next(block.text for block in response.content if block.type == "text")
        print(answer)
      `,
      tests: [
        { name: t('answer enthält den Text', 'answer holds the text'), expression: 'answer', expected: 'The capital of France is Paris.' },
        { name: t('Sucht nach dem Typ, nicht nach der Position', 'Looks for the type, not the position'), expression: '"content[" not in source' },
      ],
      hints: t(['Gib `[block.type for block in response.content]` aus.', '`next(… for block in response.content if block.type == "text")` liefert den ersten passenden Block.'], ['Print `[block.type for block in response.content]`.', '`next(… for block in response.content if block.type == "text")` returns the first matching block.']),
    },
    {
      id: 'python-llm-api-frei-kosten',
      stufe: 'frei',
      titel: t('Ein Budget einhalten', 'Staying within a budget'),
      task: t('Schreibe `affordable(budget, input_tokens, output_tokens, price_in, price_out)`: Wie viele **ganze** Anfragen passen ins Budget? Die Preise gelten pro Million Tokens.', 'Write `affordable(budget, input_tokens, output_tokens, price_in, price_out)`: how many **whole** requests fit into the budget? Prices are per million tokens.'),
      mode: 'python',
      code: python`
        def affordable(budget, input_tokens, output_tokens, price_in, price_out):
            return 0

        print(affordable(1, 1000, 200, price_in=4, price_out=20))
      `,
      solution: python`
        def affordable(budget, input_tokens, output_tokens, price_in, price_out):
            millionths = input_tokens * price_in + output_tokens * price_out
            return int(budget * 1_000_000 // millionths)

        print(affordable(1, 1000, 200, price_in=4, price_out=20))
      `,
      tests: [
        { name: t('Ein Dollar', 'One dollar'), expression: 'affordable(1, 1000, 200, 4, 20)', expected: 125 },
        { name: t('Es wird abgerundet', 'It rounds down'), expression: 'affordable(0.01, 1000, 100, 2, 10)', expected: 3 },
      ],
      hints: t(['Eine Anfrage kostet `(input_tokens * price_in + output_tokens * price_out) / 1_000_000`.', '`//` rundet ab, `int()` macht eine ganze Zahl daraus.'], ['One request costs `(input_tokens * price_in + output_tokens * price_out) / 1_000_000`.', '`//` rounds down, `int()` turns the result into a whole number.']),
    },
  ],
  'python-agent': [
    {
      id: 'python-agent-ergaenzen-chunks',
      stufe: 'ergaenzen',
      titel: t('Text in Abschnitte teilen', 'Splitting text into chunks'),
      task: t('Schreibe `chunks(text, size, overlap)`: Es teilt den Text in Stücke aus `size` **Wörtern**. Jedes Stück beginnt `overlap` Wörter vor dem Ende des vorigen, damit kein Zusammenhang verloren geht. Ist das Textende erreicht, ist Schluss.', 'Write `chunks(text, size, overlap)`: it splits the text into pieces of `size` **words**. Every piece starts `overlap` words before the end of the previous one, so no context gets lost. Stop once the end of the text is reached.'),
      mode: 'python',
      code: python`
        def chunks(text, size=4, overlap=1):
            words = text.split()
            return [text]

        print(chunks("one two three four five six seven"))
      `,
      solution: python`
        def chunks(text, size=4, overlap=1):
            words = text.split()
            result = []
            start = 0
            while start < len(words):
                result.append(" ".join(words[start:start + size]))
                if start + size >= len(words):
                    break
                start += size - overlap
            return result

        print(chunks("one two three four five six seven"))
      `,
      tests: [
        { name: t('Mit Überlappung', 'With overlap'), expression: 'chunks("one two three four five six seven")', expected: ['one two three four', 'four five six seven'] },
        { name: t('Ohne Überlappung', 'Without overlap'), expression: 'chunks("a b c d e", size=2, overlap=0)', expected: ['a b', 'c d', 'e'] },
        { name: t('Kurzer Text bleibt ganz', 'Short text stays whole'), expression: 'chunks("a b", size=4)', expected: ['a b'] },
      ],
      hints: t(['Ein Stück ist `words[start:start + size]`, zusammengesetzt mit `" ".join(…)`.', 'Der nächste Anfang liegt `size - overlap` Wörter weiter.', 'Hör auf, sobald `start + size` das Ende erreicht.'], ['One piece is `words[start:start + size]`, put together with `" ".join(…)`.', 'The next start is `size - overlap` words further on.', 'Stop as soon as `start + size` reaches the end.']),
    },
    {
      id: 'python-agent-fehler-schleife',
      stufe: 'fehler',
      titel: t('Der Agent, der abstürzt', 'The agent that crashes'),
      task: t('Der Agent fragt nach dem Wetter, führt das Werkzeug aus - und bekommt dann **Fehler 400**. Ein Schritt im Verlauf fehlt.', 'The agent asks about the weather, runs the tool - and then gets **error 400**. One step in the history is missing.'),
      mode: 'python',
      setup: python`
        TOOLS = [{"name": "get_weather", "description": "Get the current weather in a city.", "input_schema": {
            "type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}]

        def get_weather(city):
            return "18 degrees"
      `,
      code: python`
        import anthropic

        client = anthropic.Anthropic()

        # TOOLS and get_weather(city) already exist
        def ask(question):
            messages = [{"role": "user", "content": question}]
            while True:
                response = client.messages.create(
                    model="claude-opus-5-6", max_tokens=1000, tools=TOOLS, messages=messages)
                if response.stop_reason != "tool_use":
                    return next(b.text for b in response.content if b.type == "text")
                messages.append({"role": "assistant", "content": response.content})
                results = [get_weather(**b.input) for b in response.content if b.type == "tool_use"]
                messages.append({"role": "user", "content": str(results)})

        print(ask("What is the weather in Rome?"))
      `,
      solution: python`
        import anthropic

        client = anthropic.Anthropic()

        # TOOLS and get_weather(city) already exist
        def ask(question):
            messages = [{"role": "user", "content": question}]
            while True:
                response = client.messages.create(
                    model="claude-opus-5-6", max_tokens=1000, tools=TOOLS, messages=messages)
                if response.stop_reason != "tool_use":
                    return next(b.text for b in response.content if b.type == "text")
                messages.append({"role": "assistant", "content": response.content})
                results = [
                    {"type": "tool_result", "tool_use_id": b.id, "content": get_weather(**b.input)}
                    for b in response.content if b.type == "tool_use"
                ]
                messages.append({"role": "user", "content": results})

        print(ask("What is the weather in Rome?"))
      `,
      tests: [{ name: t('Der Agent antwortet', 'The agent answers'), expression: '"18 degrees" in ask("What is the weather in Rome?")' }],
      hints: t(['Die Meldung sagt es: Zu jedem `tool_use` gehört ein `tool_result`.', 'Ein Ergebnis braucht drei Felder: `type`, `tool_use_id` und `content`.', '`content` der Nachricht ist dann die **Liste** dieser Blöcke, kein Text.'], ['The message says it: every `tool_use` needs a `tool_result`.', 'A result needs three fields: `type`, `tool_use_id` and `content`.', 'The `content` of the message is then the **list** of these blocks, not a text.']),
    },
  ],
}
