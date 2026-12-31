import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.4 - Functions. */

export const examples = {
  'python-funktionen-einstieg': {
    code: python`
      def average(numbers):
          """Return the mean of a list of numbers."""
          return sum(numbers) / len(numbers)

      print(average([2, 4, 9]))
      print(average.__doc__)   # the docstring is part of the function
    `,
  },
  'python-funktionen-argumente': {
    code: python`
      def train(data, epochs=10, learning_rate=0.1):
          print(f"{len(data)} rows, {epochs} epochs, learning rate {learning_rate}")

      train([1, 2, 3])                          # both defaults
      train([1, 2, 3], 50)                      # by position
      train([1, 2, 3], learning_rate=0.01)      # by name - skips epochs

      # After * only names are allowed: nobody can mix up the values
      def split(rows, *, test_size=0.2, shuffle=True):
          print(test_size, shuffle)

      split([1, 2], test_size=0.5)
    `,
  },
  'python-funktionen-mehrere': {
    code: python`
      def min_max(numbers):
          return min(numbers), max(numbers)   # returns a tuple

      low, high = min_max([3, 9, 1, 7])       # ... and unpacks it
      print(low, high)

      def log(text):
          print("LOG", text)

      result = log("saved")
      print(result)   # no return: the function returns None
    `,
  },
  'python-funktionen-args': {
    code: python`
      def total(*numbers, **options):
          print(numbers, options)     # a tuple and a dictionary
          result = sum(numbers)
          return round(result, options.get("digits", 2))

      print(total(1.234, 2.345))
      print(total(1.234, 2.345, digits=1))

      # The other direction: spread a list or a dictionary into arguments
      values = [1, 2, 3]
      settings = {"digits": 0}
      print(total(*values, **settings))
    `,
  },
  'python-funktionen-default-falle': {
    code: python`
      def add_wrong(item, items=[]):    # this ONE list is created when def runs
          items.append(item)
          return items

      print(add_wrong("a"))
      print(add_wrong("b"))             # the "a" is still there!

      def add(item, items=None):
          if items is None:
              items = []                # a new list for every call
          items.append(item)
          return items

      print(add("a"))
      print(add("b"))
    `,
  },
  'python-funktionen-lambda': {
    code: python`
      models = [("small", 0.81), ("large", 0.93), ("medium", 0.88)]

      # Functions are values: sorted() calls this one for every element
      best_first = sorted(models, key=lambda model: model[1], reverse=True)
      print(best_first)

      def apply(function, value):
          return function(value)

      print(apply(str.upper, "ada"), apply(lambda x: x * 2, 21))
    `,
  },
  'python-funktionen-typen': {
    code: python`
      def accuracy(correct: int, total: int) -> float:
          return correct / total

      print(accuracy(45, 50))

      # Python stores the hints, but does not check them when running:
      print(accuracy.__annotations__)
      print(accuracy(True, 4))

      # "either a str or None", "a list of floats"
      def find(name: str, scores: list[float]) -> str | None:
          return name if scores else None

      print(find("Ada", []))
    `,
  },
  'python-funktionen-uebung': {
    code: python`
      # Write normalize(values, low=0, high=1).
      # It stretches the numbers so that the smallest becomes low and the largest high:
      #   normalize([10, 20, 30])            -> [0.0, 0.5, 1.0]
      #   normalize([10, 20, 30], high=10)   -> [0.0, 5.0, 10.0]
      # If all values are the same, every result is low.

      def normalize(values):
          return values
    `,
    solution: python`
      def normalize(values, low=0, high=1):
          smallest, largest = min(values), max(values)
          span = largest - smallest
          result = []
          for value in values:
              share = (value - smallest) / span if span else 0
              result.append(low + share * (high - low))
          return result

      print(normalize([10, 20, 30], high=10))
    `,
    tests: [
      { name: { de: 'Standard: von 0 bis 1', en: 'Default: from 0 to 1' }, expression: 'normalize([10, 20, 30])', expected: [0, 0.5, 1] },
      { name: { de: 'Mit high=10', en: 'With high=10' }, expression: 'normalize([10, 20, 30], high=10)', expected: [0, 5, 10] },
      { name: { de: 'Von -1 bis 1', en: 'From -1 to 1' }, expression: 'normalize([4, 2, 3], -1, 1)', expected: [1, -1, 0] },
      { name: { de: 'Lauter gleiche Werte', en: 'All values the same' }, expression: 'normalize([5, 5])', expected: [0, 0] },
    ],
    hints: {
      de: ['Der Anteil eines Wertes zwischen Minimum und Maximum ist `(value - smallest) / (largest - smallest)`.', 'Diesen Anteil streckst du auf den Zielbereich: `low + share * (high - low)`.', 'Sind alle Werte gleich, wäre der Nenner 0. Fang das vorher ab: `share = … if span else 0`'],
      en: ['The share of a value between minimum and maximum is `(value - smallest) / (largest - smallest)`.', 'Stretch that share onto the target range: `low + share * (high - low)`.', 'If all values are the same, the denominator would be 0. Handle that first: `share = … if span else 0`'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  scope: python`
    counter = 0

    def show():
        print(counter)      # reading a variable from outside: fine

    def increase():
        counter = 1         # creates a NEW local variable - the outer one stays 0

    def increase_really():
        global counter      # possible, but better: pass the value in and return the new one
        counter += 1
  `,
}
