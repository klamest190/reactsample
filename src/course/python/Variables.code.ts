import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.2 - Variables, numbers and text. */

export const examples = {
  'python-variablen-einstieg': {
    code: python`
      product = "Keyboard"    # str   - text
      price = 49.9            # float - decimal number
      stock = 12              # int   - whole number
      available = stock > 0   # bool  - True or False
      note = None             # None  - "no value"

      print(f"{product}: {price} EUR, {stock} in stock")
      print(type(product), type(price), type(stock), type(available), type(note))
    `,
  },
  'python-variablen-zahlen': {
    code: python`
      print(7 / 2)     # 3.5 - division always gives a float
      print(7 // 2)    # 3   - floor division: rounded down
      print(7 % 2)     # 1   - remainder
      print(2 ** 10)   # 1024 - power

      print(2 ** 100)  # int has no upper limit
      print(0.1 + 0.2) # floats are inexact, as in every language
      print(round(0.1 + 0.2, 2))

      million = 1_000_000   # underscores only help the reader
      print(million)
    `,
  },
  'python-variablen-fstrings': {
    code: python`
      name = "Ada"
      score = 0.91834
      users = 1234567

      print(f"{name} has {len(name)} letters")
      print(f"Accuracy: {score:.1%}")     # as a percentage with one decimal
      print(f"Loss: {score:.3f}")         # three decimals
      print(f"Users: {users:,}")          # thousands separator
      print(f"{name:<10}|{score:>8.2f}|") # width and alignment
      print(f"{score=}")                  # name and value - handy for debugging
    `,
  },
  'python-variablen-slicing': {
    code: python`
      word = "Python"
      #       012345   index from the front
      #      -6....-1  index from the back

      print(word[0], word[-1])   # first and last character
      print(word[0:3])           # from 0 up to, but not including, 3
      print(word[:3], word[3:])  # leaving out an end means "from the start" / "to the end"
      print(word[::-1])          # step -1: backwards

      # word[0] = "J" would fail: strings cannot be changed, only replaced
      print("J" + word[1:])
    `,
  },
  'python-variablen-methoden': {
    code: python`
      raw = "  Ada Lovelace, ada@example.com  "

      clean = raw.strip()             # remove whitespace at both ends
      name, email = clean.split(", ") # cut into parts
      print(name.upper(), email.replace("@", " at "))

      print("ada" in email)           # does the text contain it?
      print(email.endswith(".com"))
      print("-".join(["2026", "12", "31"]))
    `,
  },
  'python-variablen-typfehler': {
    code: python`
      age = "36"          # looks like a number, but is text (from a form, a file, an API)
      print(int(age) + 1) # converted: works
      print(age + 1)      # TypeError: Python does not guess
    `,
  },
  'python-variablen-uebung': {
    code: python`
      line = "  notebook ; 1299.5 ; 3 "

      # Take the line apart and create three variables:
      #   name      "Notebook"   (first letter in upper case)
      #   total     price times quantity, as a number
      #   summary   "Notebook: 3,898.50 EUR"
    `,
    solution: python`
      line = "  notebook ; 1299.5 ; 3 "

      raw_name, raw_price, raw_quantity = line.split(";")
      name = raw_name.strip().capitalize()
      total = float(raw_price) * int(raw_quantity)
      summary = f"{name}: {total:,.2f} EUR"
      print(summary)
    `,
    tests: [
      { name: { de: 'name ist „Notebook“', en: 'name is “Notebook”' }, expression: 'name', expected: 'Notebook' },
      { name: { de: 'total ist 3898.5', en: 'total is 3898.5' }, expression: 'total', expected: 3898.5 },
      { name: { de: 'summary ist richtig formatiert', en: 'summary is formatted correctly' }, expression: 'summary', expected: 'Notebook: 3,898.50 EUR' },
    ],
    hints: {
      de: ['`line.split(";")` liefert drei Teile, die du gleich drei Variablen zuweisen kannst.', '`.strip()` entfernt Leerzeichen, `.capitalize()` schreibt den ersten Buchstaben groß. `float()` und `int()` kommen mit Leerzeichen am Rand zurecht.', 'Tausenderpunkte und zwei Nachkommastellen zusammen: `{total:,.2f}`'],
      en: ['`line.split(";")` returns three parts that you can assign to three variables at once.', '`.strip()` removes spaces, `.capitalize()` makes the first letter upper case. `float()` and `int()` cope with spaces around the number.', 'Thousands separator and two decimals together: `{total:,.2f}`'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  umwandeln: python`
    int("42")        # 42
    float("3.5")     # 3.5
    str(42)          # "42"
    int(3.9)         # 3 - cuts off, does not round
    bool("")         # False - empty text counts as False
    int("3.5")       # ValueError - not a whole number
  `,
}
