import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.5 - Lists, tuples and comprehensions. */

export const examples = {
  'python-listen-einstieg': {
    code: python`
      scores = [72, 95, 88]
      scores.append(60)          # add at the end
      print(scores, len(scores))
      print(scores[0], scores[-1], scores[1:3])

      passed = [s for s in scores if s >= 70]   # a new list in one line
      print(passed)
      print(max(scores), sum(scores) / len(scores))
    `,
  },
  'python-listen-aendern': {
    code: python`
      tasks = ["write", "test", "ship"]
      tasks[1] = "review"            # replace
      tasks.insert(0, "plan")        # insert at a position
      last = tasks.pop()             # remove the last one and return it
      tasks.remove("write")          # remove by value
      print(tasks, last)
      print("plan" in tasks, tasks + ["celebrate"])

      numbers = [3, 1, 2]
      print(sorted(numbers), numbers)   # sorted() returns a NEW list
      print(numbers.sort(), numbers)    # .sort() changes the list and returns None
    `,
  },
  'python-listen-tupel': {
    code: python`
      point = (3, 4)            # a tuple: like a list, but it cannot be changed
      x, y = point              # unpacking
      print(x, y)

      x, y = y, x               # swap without a helper variable
      print(x, y)

      first, *middle, last = [1, 2, 3, 4, 5]
      print(first, middle, last)

      # Lists of tuples are a common shape for data
      examples = [("great film", "positive"), ("boring", "negative")]
      for text, label in examples:
          print(f"{label:<10}{text}")
    `,
  },
  'python-listen-comprehension': {
    code: python`
      words = ["Token", "model", "AI", "data"]

      print([w.lower() for w in words])                 # transform every element
      print([w for w in words if len(w) > 2])           # keep only some
      print([len(w) if w != "AI" else 0 for w in words]) # if/else BEFORE for: decide per element

      # Two loops: every combination
      print([(a, b) for a in "ab" for b in (1, 2)])

      # The same as a loop
      result = []
      for w in words:
          if len(w) > 2:
              result.append(w.lower())
      print(result)
    `,
  },
  'python-listen-generator': {
    code: python`
      numbers = [4, 8, 15, 16, 23, 42]

      # Without brackets no list is built - the values are produced one at a time
      print(sum(n * n for n in numbers))
      print(any(n > 40 for n in numbers), all(n > 5 for n in numbers))

      def batches(items, size):
          for start in range(0, len(items), size):
              yield items[start:start + size]   # hands out a piece, then waits

      for batch in batches(numbers, 4):
          print(batch)
    `,
  },
  'python-listen-kopie': {
    code: python`
      a = [1, 2, 3]
      b = a             # NOT a copy: a second name for the same list
      b.append(4)
      print(a, a is b)

      c = a.copy()      # a real copy (a[:] or list(a) do the same)
      c.append(5)
      print(a, c)

      grid = [[0, 0]] * 2            # twice the SAME inner list
      grid[0][0] = 1
      print(grid)
      grid = [[0, 0] for _ in range(2)]   # a new inner list every time
      grid[0][0] = 1
      print(grid)
    `,
  },
  'python-listen-uebung': {
    code: python`
      reviews = [
          ("Great keyboard", 5),
          ("", 4),
          ("Stopped working after a week", 1),
          ("Okay for the price", 3),
          ("I love it", 5),
      ]

      # texts    all texts that are not empty, in lower case
      # labels   for the same reviews: "positive" from 4 stars, otherwise "negative"
      # best     the review (the whole tuple) with the longest text
      texts = []
      labels = []
      best = None
    `,
    solution: python`
      reviews = [
          ("Great keyboard", 5),
          ("", 4),
          ("Stopped working after a week", 1),
          ("Okay for the price", 3),
          ("I love it", 5),
      ]

      texts = [text.lower() for text, stars in reviews if text]
      labels = ["positive" if stars >= 4 else "negative" for text, stars in reviews if text]
      best = max(reviews, key=lambda review: len(review[0]))
      print(texts, labels, best, sep="\n")
    `,
    tests: [
      { name: { de: 'texts: vier Texte in Kleinbuchstaben', en: 'texts: four texts in lower case' }, expression: 'texts', expected: ['great keyboard', 'stopped working after a week', 'okay for the price', 'i love it'] },
      { name: { de: 'labels passt zu texts', en: 'labels matches texts' }, expression: 'labels', expected: ['positive', 'negative', 'negative', 'positive'] },
      { name: { de: 'best ist die längste Bewertung', en: 'best is the longest review' }, expression: 'best', expected: ['Stopped working after a week', 1] },
    ],
    hints: {
      de: ['In einer Comprehension kannst du gleich auspacken: `for text, stars in reviews`.', 'Ein leerer Text zählt als `False` - `if text` am Ende genügt als Filter. Für `labels` kommt die Entscheidung nach vorn: `"positive" if stars >= 4 else "negative"`.', '`max(reviews, key=lambda review: len(review[0]))`'],
      en: ['You can unpack right inside a comprehension: `for text, stars in reviews`.', 'An empty text counts as `False` - `if text` at the end is enough as a filter. For `labels` the decision comes first: `"positive" if stars >= 4 else "negative"`.', '`max(reviews, key=lambda review: len(review[0]))`'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  aufbau: python`
    [ expression     for item in items     if condition ]
    #  what goes in      where from           which ones (optional)
  `,
}
