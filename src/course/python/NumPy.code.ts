import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.9 - NumPy: computing with arrays. */

export const examples = {
  'python-numpy-einstieg': {
    code: python`
      import numpy as np

      prices = np.array([10.0, 20.0, 40.0])
      print(prices * 1.19)          # every element at once - no loop
      print(prices + np.array([1, 2, 3]))
      print(prices.mean(), prices.max(), prices.sum())

      print([10.0, 20.0] * 2)       # a list, by contrast, is repeated
    `,
  },
  'python-numpy-shape': {
    code: python`
      import numpy as np

      # 3 students (rows), 2 exams (columns)
      scores = np.array([[80, 90],
                         [60, 70],
                         [95, 85]])

      print(scores.shape)          # (rows, columns)
      print(scores[0, 1])          # row 0, column 1
      print(scores[:, 0])          # all rows, column 0

      print(scores.mean())         # everything
      print(scores.mean(axis=0))   # the rows disappear: one value per exam
      print(scores.mean(axis=1))   # the columns disappear: one value per student

      print(np.arange(6).reshape(2, 3))
    `,
  },
  'python-numpy-masken': {
    code: python`
      import numpy as np

      ages = np.array([17, 25, 42, 15, 67])
      adult = ages >= 18
      print(adult)                 # a comparison gives one True/False per element
      print(ages[adult])           # ... and selects with it
      print(adult.sum(), adult.mean())   # True counts as 1: number and share

      print(ages[(ages >= 18) & (ages < 65)])   # & instead of and, with brackets
      print(np.where(ages >= 18, "adult", "minor"))
    `,
  },
  'python-numpy-matrix': {
    code: python`
      import numpy as np

      # Two flats: square meters, rooms, distance to the center
      flats = np.array([[50, 2, 3.0],
                        [80, 3, 1.0]])
      weights = np.array([10, 50, -20])   # what each feature is worth

      # By hand for the first flat: multiply in pairs, then add up
      print(50 * 10 + 2 * 50 + 3.0 * -20)

      # For all flats at once: (2, 3) @ (3,) -> (2,)
      print(flats @ weights)

      # Two sets of weights: (2, 3) @ (3, 2) -> (2, 2)
      two = np.array([[10, 0], [50, 0], [-20, 1]])
      print((flats @ two).shape)
      print(flats @ two)
    `,
  },
  'python-numpy-broadcasting': {
    code: python`
      import numpy as np

      data = np.array([[1.0, 100.0],
                       [2.0, 200.0],
                       [3.0, 600.0]])

      column_means = data.mean(axis=0)
      print(column_means, column_means.shape)

      # (3, 2) - (2,): the row of means is applied to every row
      print(data - column_means)

      # (3, 1) * (1, 2): both grow to (3, 2)
      print(np.array([[1], [2], [3]]) * np.array([[1, 10]]))
    `,
  },
  'python-numpy-zufall': {
    code: python`
      import numpy as np

      rng = np.random.default_rng(seed=42)   # same seed, same numbers
      print(rng.random(3).round(2))              # evenly between 0 and 1
      print(rng.integers(1, 7, size=5))          # five dice
      print(rng.normal(0, 1, size=3).round(2))   # bell curve around 0
      print(rng.permutation(5))                  # 0 to 4, shuffled
    `,
  },
  'python-numpy-tempo': {
    code: python`
      import time
      import numpy as np

      numbers = list(range(1_000_000))
      array = np.arange(1_000_000, dtype=np.int64)   # 64-bit integers: the squares get big

      start = time.perf_counter()
      a = sum([n * n for n in numbers])
      loop = time.perf_counter() - start

      start = time.perf_counter()
      b = (array * array).sum()
      vectorized = time.perf_counter() - start

      print(a == b)
      print(f"loop {loop * 1000:.0f} ms, NumPy {vectorized * 1000:.0f} ms")
    `,
  },
  'python-numpy-uebung': {
    code: python`
      import numpy as np

      # 4 models (rows), scores in 3 tests (columns)
      scores = np.array([[0.70, 0.80, 0.90],
                         [0.90, 0.60, 0.60],
                         [0.80, 0.85, 0.75],
                         [0.50, 0.95, 0.65]])
      weights = np.array([0.5, 0.3, 0.2])   # how much each test counts

      # Without a loop:
      #   total     weighted overall score per model, shape (4,)
      #   winner    index of the best model (np.argmax)
      #   solid     only the rows of scores in which NO test is below 0.7
      total = None
      winner = None
      solid = None
    `,
    solution: python`
      import numpy as np

      # 4 models (rows), scores in 3 tests (columns)
      scores = np.array([[0.70, 0.80, 0.90],
                         [0.90, 0.60, 0.60],
                         [0.80, 0.85, 0.75],
                         [0.50, 0.95, 0.65]])
      weights = np.array([0.5, 0.3, 0.2])   # how much each test counts

      total = scores @ weights
      winner = np.argmax(total)
      solid = scores[scores.min(axis=1) >= 0.7]
      print(total, winner, solid, sep="\n")
    `,
    tests: [
      { name: { de: 'total: ein Wert pro Modell', en: 'total: one value per model' }, expression: 'total', expected: [0.77, 0.75, 0.805, 0.665] },
      { name: { de: 'winner ist Modell 2', en: 'winner is model 2' }, expression: 'winner', expected: 2 },
      { name: { de: 'solid enthält zwei Zeilen', en: 'solid contains two rows' }, expression: 'solid', expected: [[0.7, 0.8, 0.9], [0.8, 0.85, 0.75]] },
      { name: { de: 'Ohne Schleife', en: 'Without a loop' }, expression: '"for " not in source' },
    ],
    hints: {
      de: ['Eine Matrix mal ein Vektor mit Gewichten: `scores @ weights`.', '`np.argmax(total)` liefert die Position des größten Werts.', 'Das schlechteste Ergebnis pro Zeile ist `scores.min(axis=1)`. Der Vergleich damit ergibt eine Maske.'],
      en: ['A matrix times a vector of weights: `scores @ weights`.', '`np.argmax(total)` returns the position of the largest value.', 'The worst result per row is `scores.min(axis=1)`. Comparing it gives you a mask.'],
    },
  },
} satisfies Record<string, CodeExample>
