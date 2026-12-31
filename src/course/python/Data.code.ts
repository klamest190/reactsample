import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.10 - Preparing data. */

export const examples = {
  'python-daten-einstieg': {
    code: python`
      import numpy as np

      # Raw data: what we know about each flat - and what it costs
      flats = [
          {"size": 50, "rooms": 2, "rent": 800},
          {"size": 80, "rooms": 3, "rent": 1150},
          {"size": 35, "rooms": 1, "rent": 620},
      ]

      X = np.array([[f["size"], f["rooms"]] for f in flats])   # features: the input
      y = np.array([f["rent"] for f in flats])                 # labels: the answer to learn
      print(X.shape, y.shape)
      print(X)
    `,
  },
  'python-daten-aufraeumen': {
    code: python`
      from statistics import median

      rows = [
          {"size": 50, "city": "Berlin"},
          {"size": None, "city": "berlin "},    # missing value, different spelling
          {"size": 80, "city": "Hamburg"},
          {"size": 8000, "city": "Hamburg"},    # surely a typo
          {"size": 50, "city": "Berlin"},       # duplicate
      ]

      # 1. Same spelling everywhere
      for row in rows:
          row["city"] = row["city"].strip().title()

      # 2. Remove impossible values and duplicates
      rows = [r for r in rows if r["size"] is None or 10 <= r["size"] <= 500]
      unique = []
      for row in rows:
          if row not in unique:
              unique.append(row)

      # 3. Fill the gaps with the median (robust against outliers)
      middle = median(r["size"] for r in unique if r["size"] is not None)
      for row in unique:
          if row["size"] is None:
              row["size"] = middle

      print(*unique, sep="\n")
    `,
  },
  'python-daten-onehot': {
    code: python`
      cities = ["Berlin", "Hamburg", "Berlin", "Munich"]
      categories = sorted(set(cities))

      # One column per city: 1 where it matches, otherwise 0
      encoded = [[1 if city == c else 0 for c in categories] for city in cities]

      print(categories)
      for city, row in zip(cities, encoded):
          print(row, city)
    `,
  },
  'python-daten-skalieren': {
    code: python`
      import numpy as np

      # square meters and year of construction: very different scales
      X = np.array([[50, 1990], [80, 2010], [35, 1960], [120, 2020]], dtype=float)

      mean = X.mean(axis=0)
      std = X.std(axis=0)      # standard deviation: how far values spread
      scaled = (X - mean) / std

      print(scaled.round(2))
      print(scaled.mean(axis=0).round(2), scaled.std(axis=0))   # now 0 and 1
    `,
  },
  'python-daten-aufteilen': {
    code: python`
      import numpy as np

      def train_test_split(X, y, test_size=0.2, seed=0):
          order = np.random.default_rng(seed).permutation(len(X))   # shuffle
          cut = int(len(X) * (1 - test_size))
          train, test = order[:cut], order[cut:]
          return X[train], X[test], y[train], y[test]

      X = np.arange(20).reshape(10, 2)
      y = np.arange(10)
      X_train, X_test, y_train, y_test = train_test_split(X, y)

      print(X_train.shape, X_test.shape)
      print("test:", y_test)
      print("in both:", set(y_train.tolist()) & set(y_test.tolist()))
    `,
  },
  'python-daten-uebung': {
    code: python`
      import numpy as np

      # Write prepare(X_train, X_test). It standardizes both tables
      # (minus the mean, divided by the standard deviation, per column) -
      # but takes mean and standard deviation ONLY from the training data.
      # A column in which all training values are the same must not cause a division by 0:
      # divide by 1 there.

      def prepare(X_train, X_test):
          return X_train, X_test
    `,
    solution: python`
      import numpy as np

      def prepare(X_train, X_test):
          mean = X_train.mean(axis=0)
          std = X_train.std(axis=0)
          std = np.where(std == 0, 1, std)
          return (X_train - mean) / std, (X_test - mean) / std

      train = np.array([[0.0, 5.0], [10.0, 5.0]])
      test = np.array([[20.0, 6.0]])
      print(*prepare(train, test), sep="\n")
    `,
    tests: [
      { name: { de: 'Trainingsdaten: Mittelwert 0, Streuung 1', en: 'Training data: mean 0, spread 1' }, expression: 'prepare(np.array([[0.0], [10.0]]), np.array([[5.0]]))[0]', expected: [[-1], [1]] },
      { name: { de: 'Testdaten mit den Werten des Trainings', en: 'Test data with the values from training' }, expression: 'prepare(np.array([[0.0], [10.0]]), np.array([[20.0], [5.0]]))[1]', expected: [[3], [0]] },
      { name: { de: 'Konstante Spalte', en: 'Constant column' }, expression: 'prepare(np.array([[5.0], [5.0]]), np.array([[6.0]]))[1]', expected: [[1]] },
    ],
    hints: {
      de: ['Berechne `mean` und `std` einmal aus `X_train` - mit `axis=0`, also pro Spalte.', 'Wende dieselben zwei Werte auf **beide** Tabellen an.', 'Nullen ersetzen: `std = np.where(std == 0, 1, std)`'],
      en: ['Compute `mean` and `std` once from `X_train` - with `axis=0`, so per column.', 'Apply the same two values to **both** tables.', 'Replace zeros: `std = np.where(std == 0, 1, std)`'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  pandas: python`
    import pandas as pd

    df = pd.read_csv("flats.csv")
    df.head()                                          # the first rows
    df.info()                                          # columns, types, missing values

    df["city"] = df["city"].str.strip().str.title()
    df = df.drop_duplicates()
    df["size"] = df["size"].fillna(df["size"].median())
    df = pd.get_dummies(df, columns=["city"])          # one-hot
    df.groupby("rooms")["rent"].mean()                 # like GROUP BY in SQL
  `,
}
