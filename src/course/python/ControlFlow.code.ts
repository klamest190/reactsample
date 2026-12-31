import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.3 - Conditions and loops. */

export const examples = {
  'python-kontrollfluss-einstieg': {
    code: python`
      temperatures = [12, 19, 27, 31]

      for t in temperatures:
          if t >= 30:
              label = "hot"
          elif t >= 20:
              label = "warm"
          else:
              label = "cool"
          print(t, label)
    `,
  },
  'python-kontrollfluss-bedingungen': {
    code: python`
      age = 25
      member = False

      if 18 <= age < 65 and not member:   # comparisons can be chained
          print("Full price")

      # Empty and zero count as False, everything else as True
      for value in [0, 1, "", "text", [], [0], None]:
          print(repr(value), "->", bool(value))

      # A condition as an expression: value if condition else other value
      price = 5 if member else 9
      print("Price:", price)
    `,
  },
  'python-kontrollfluss-for': {
    code: python`
      names = ["Ada", "Grace", "Alan"]

      for i in range(3):            # 0, 1, 2 - the end is not included
          print("round", i)

      for number, name in enumerate(names, start=1):  # position and value
          print(number, name)

      points = [90, 85, 70]
      for name, score in zip(names, points):          # two lists side by side
          print(name, score)

      print(list(range(10, 0, -3)))
    `,
  },
  'python-kontrollfluss-while': {
    code: python`
      balance = 1000
      years = 0

      while balance < 1500:     # as long as the condition is true
          balance *= 1.05       # short for: balance = balance * 1.05
          years += 1
      print(f"After {years} years: {balance:.2f}")

      # break ends the loop, continue jumps to the next round
      for n in [4, 7, -1, 9]:
          if n < 0:
              print("invalid value, stop")
              break
          if n % 2 == 0:
              continue
          print("odd:", n)
    `,
  },
  'python-kontrollfluss-match': {
    code: python`
      def handle(command):
          match command.split():
              case ["quit"]:
                  return "Goodbye"
              case ["add", item]:
                  return f"Added: {item}"
              case ["add", *items]:
                  return f"Added {len(items)} items"
              case _:
                  return "Unknown command"

      for text in ["add milk", "add milk eggs", "quit", "dance"]:
          print(handle(text))
    `,
  },
  'python-kontrollfluss-uebung': {
    code: python`
      losses = [0.90, 0.55, 0.40, 0.38, 0.39, 0.41, 0.20]

      # A model reports its loss after every round of training. Training should stop
      # as soon as a loss is NOT smaller than the one before.
      #   best      the smallest loss up to that point
      #   stopped   the number of the round in which training stops (counting from 1)
      best = None
      stopped = None
    `,
    solution: python`
      losses = [0.90, 0.55, 0.40, 0.38, 0.39, 0.41, 0.20]

      best = None
      stopped = None
      for epoch, loss in enumerate(losses, start=1):
          if best is not None and loss >= best:
              stopped = epoch
              break
          best = loss
      print(best, stopped)
    `,
    tests: [
      { name: { de: 'best ist 0.38', en: 'best is 0.38' }, expression: 'best', expected: 0.38 },
      { name: { de: 'Schluss in Runde 5', en: 'Stops in round 5' }, expression: 'stopped', expected: 5 },
    ],
    hints: {
      de: ['`enumerate(losses, start=1)` liefert die Nummer der Runde und den Wert.', 'In der ersten Runde ist `best` noch `None` - damit darfst du nicht vergleichen: `if best is not None and loss >= best:`', 'Merke dir die Runde und verlasse die Schleife mit `break`. Sonst: `best = loss`.'],
      en: ['`enumerate(losses, start=1)` gives you the round number and the value.', 'In the first round `best` is still `None` - you cannot compare with that: `if best is not None and loss >= best:`', 'Remember the round and leave the loop with `break`. Otherwise: `best = loss`.'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  schleifen: python`
    # like in JavaScript or Java - works, but nobody writes it
    for i in range(len(names)):
        print(names[i])

    # the Python way
    for name in names:
        print(name)
  `,
}
