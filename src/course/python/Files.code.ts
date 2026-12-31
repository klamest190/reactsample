import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.8 - Errors, files and modules. */

export const examples = {
  'python-dateien-einstieg': {
    code: python`
      import json

      settings = {"model": "claude-opus-5-6", "max_tokens": 500}

      with open("settings.json", "w") as file:    # closed automatically at the end
          json.dump(settings, file, indent=2)

      with open("settings.json") as file:
          loaded = json.load(file)

      print(loaded["model"], loaded == settings)
    `,
  },
  'python-dateien-try': {
    code: python`
      def to_number(text):
          try:
              return float(text)
          except ValueError as error:      # only this kind of error
              print("skipped:", error)
              return None

      print([to_number(t) for t in ["3.5", "n/a", "7"]])

      try:
          value = {"a": 1}["b"]
      except (KeyError, IndexError) as error:
          print(type(error).__name__, error)
      else:
          print("only without an error")
      finally:
          print("always")
    `,
  },
  'python-dateien-raise': {
    code: python`
      class BudgetExceeded(Exception):
          """Raised when a request would cost too much."""

      def check_budget(tokens, limit=1000):
          if tokens < 0:
              raise ValueError(f"tokens must not be negative: {tokens}")
          if tokens > limit:
              raise BudgetExceeded(f"{tokens} tokens, allowed are {limit}")
          return "ok"

      for tokens in [200, 5000, -1]:
          try:
              print(check_budget(tokens))
          except BudgetExceeded as error:
              print("Too expensive:", error)
          except ValueError as error:
              print("Wrong input:", error)
    `,
  },
  'python-dateien-zeilen': {
    code: python`
      from pathlib import Path

      path = Path("notes.txt")
      path.write_text("first line\nsecond line\n\nfourth line\n", encoding="utf-8")

      with open(path, encoding="utf-8") as file:
          for number, line in enumerate(file, start=1):   # line by line, even for huge files
              line = line.strip()
              if line:
                  print(number, line)

      print(path.exists(), path.suffix, path.stem)
      print(len(path.read_text(encoding="utf-8").splitlines()), "lines")
    `,
  },
  'python-dateien-csv': {
    code: python`
      import csv

      with open("sales.csv", "w", newline="") as file:
          file.write("product,price\nPen,1.20\nBook,12.50\n")

      with open("sales.csv", newline="") as file:
          rows = list(csv.DictReader(file))

      print(rows[0])                                 # everything is text ...
      print(sum(float(row["price"]) for row in rows)) # ... so convert it
    `,
  },
  'python-dateien-module': {
    code: python`
      from pathlib import Path

      # Normally you would create this file in the editor
      Path("textutils.py").write_text('''
      def shorten(text, length=10):
          return text if len(text) <= length else text[:length] + "..."

      if __name__ == "__main__":
          print("only when started directly, not when imported")
      ''')

      import textutils
      from textutils import shorten

      print(textutils.shorten("A module is a file"))
      print(shorten("short"))
      print(__name__, textutils.__name__)
    `,
  },
  'python-dateien-uebung': {
    code: python`
      # The file log.jsonl has one JSON object per line - a common format for AI data.
      # Some lines are broken. Write load(path):
      #   it returns a tuple (rows, broken)
      #   rows     all readable objects as a list
      #   broken   how many lines could not be read
      # Empty lines do not count at all.

      import json

      def load(path):
          return [], 0

      print(load("log.jsonl"))
    `,
    setup: python`
      with open("log.jsonl", "w") as _file:
          _file.write('{"text": "good", "label": 1}\n{"text": "bad"\n\n{"text": "fine", "label": 1}\nnot json\n')
      with open("empty.jsonl", "w") as _file:
          pass
    `,
    solution: python`
      import json

      def load(path):
          rows = []
          broken = 0
          with open(path) as file:
              for line in file:
                  if not line.strip():
                      continue
                  try:
                      rows.append(json.loads(line))
                  except json.JSONDecodeError:
                      broken += 1
          return rows, broken

      print(load("log.jsonl"))
    `,
    tests: [
      { name: { de: 'Zwei lesbare Zeilen', en: 'Two readable lines' }, expression: 'load("log.jsonl")[0]', expected: [{ text: 'good', label: 1 }, { text: 'fine', label: 1 }] },
      { name: { de: 'Zwei kaputte Zeilen', en: 'Two broken lines' }, expression: 'load("log.jsonl")[1]', expected: 2 },
      { name: { de: 'Leere Datei', en: 'Empty file' }, expression: 'load("empty.jsonl") == ([], 0) and load("log.jsonl")[1] == 2' },
    ],
    hints: {
      de: ['Lauf mit `for line in file` durch die Datei und überspringe leere Zeilen mit `continue`.', '`json.loads(line)` liest einen Text (mit s wie String), `json.load(file)` eine ganze Datei.', 'Das `try` gehört **in** die Schleife, damit nach einer kaputten Zeile weitergelesen wird: `except json.JSONDecodeError:`'],
      en: ['Go through the file with `for line in file` and skip empty lines with `continue`.', '`json.loads(line)` reads a text (s as in string), `json.load(file)` a whole file.', 'The `try` belongs **inside** the loop, so reading continues after a broken line: `except json.JSONDecodeError:`'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  zuBreit: python`
    try:
        run_everything()
    except:                 # catches EVERYTHING - typos in your own code too, even Ctrl+C
        pass                # ... and nobody ever finds out
  `,
  projekt: python`
    my_project/
      .venv/               # the virtual environment - never commit it
      pyproject.toml       # name, version and required packages
      main.py
      shop/                # a package: a folder with modules
        __init__.py
        prices.py          # from shop.prices import total
      tests/
        test_prices.py     # pytest finds files and functions called test_...
  `,
  test: python`
    # tests/test_prices.py - run with: pytest
    from shop.prices import total

    def test_total_adds_tax():
        assert total(100) == 119
  `,
}
