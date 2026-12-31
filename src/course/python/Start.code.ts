import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.1 - Getting to know Python. */

export const examples = {
  'python-start-einstieg': {
    code: python`
      # Everything after # is a comment - Python ignores it
      name = "Ada"
      year = 2026

      print("Hello,", name)
      print("In ten years it will be", year + 10)
    `,
  },
  'python-start-einrueckung': {
    code: python`
      temperature = 28

      if temperature > 25:
          print("It is hot.")        # indented: belongs to the if
          print("Drink some water.") # still belongs to it
      print("Done.")                 # not indented: always runs
    `,
  },
  'python-start-fehler': {
    code: python`
      def greet(name):
          return "Hello, " + nane

      print("Start")
      print(greet("Ada"))
      print("Never reached")
    `,
  },
  'python-start-zen': {
    code: python`
      import sys

      print("Python", sys.version.split()[0])

      # A small easter egg: the design rules of the language
      import this
    `,
  },
  'python-start-uebung': {
    code: python`
      price = 40
      discount = 10   # percent

      # 1. Compute the reduced price and store it in the variable "total"

      # 2. Print it in this form:  Total: 36.0
    `,
    solution: python`
      price = 40
      discount = 10   # percent

      total = price - price * discount / 100
      print("Total:", total)
    `,
    tests: [
      { name: { de: 'total ist 36', en: 'total is 36' }, expression: 'total', expected: 36 },
      { name: { de: 'Die Ausgabe lautet Total: 36.0', en: 'The output reads Total: 36.0' }, expression: 'output.strip()', expected: 'Total: 36.0' },
    ],
    hints: {
      de: ['Zehn Prozent von `price` sind `price * discount / 100`.', 'Zieh das vom Preis ab und speichere es: `total = price - …`', '`print("Total:", total)` setzt das Leerzeichen selbst.'],
      en: ['Ten percent of `price` is `price * discount / 100`.', 'Subtract that from the price and store it: `total = price - …`', '`print("Total:", total)` adds the space by itself.'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  vergleich: python`
    # Python                          // JavaScript
    # if ready:                       if (ready) {
    #     start()                       start();
    #                                 }
    # True, False, None               true, false, null
    # and, or, not                    &&, ||, !
    # snake_case                      camelCase
  `,
  datei: python`
    python3 main.py        # run a file
    python3                # interactive: type a line, see its value (exit() quits)
  `,
  umgebung: python`
    python3 -m venv .venv          # create a virtual environment in the folder .venv
    source .venv/bin/activate      # switch it on (Windows: .venv\Scripts\activate)
    pip install numpy anthropic    # installs only into this environment
    python main.py
  `,
}
