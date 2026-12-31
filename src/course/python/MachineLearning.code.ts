import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.11 - Machine learning. */

export const examples = {
  'python-ml-einstieg': {
    code: python`
      import numpy as np

      hours = np.array([1, 2, 3, 4, 5])         # hours of study
      points = np.array([12, 19, 31, 42, 48])   # points in the exam

      # The model: points = w * hours. Learning means: find a good w.
      def loss(w):
          prediction = w * hours
          return ((prediction - points) ** 2).mean()   # mean squared error

      for w in [5, 8, 10, 12]:
          print(f"w = {w:>2}   loss = {loss(w):6.1f}")
    `,
  },
  'python-ml-gradient': {
    code: python`
      import numpy as np

      hours = np.array([1, 2, 3, 4, 5])
      points = np.array([12, 19, 31, 42, 48])

      w = 0.0
      learning_rate = 0.02

      for step in range(1, 11):
          error = w * hours - points
          gradient = 2 * (error * hours).mean()   # slope of the loss at this w
          w -= learning_rate * gradient           # one step downhill
          print(f"step {step:>2}   w = {w:.3f}   loss = {(error ** 2).mean():.2f}")

      print("6 hours ->", round(w * 6), "points")
    `,
  },
  'python-ml-knn': {
    code: python`
      import numpy as np

      # Fruit: weight in grams, sweetness from 0 to 10
      X = np.array([[150, 7], [170, 8], [160, 6], [100, 2], [110, 3], [95, 1]], dtype=float)
      y = ["apple", "apple", "apple", "lemon", "lemon", "lemon"]

      mean, std = X.mean(axis=0), X.std(axis=0)

      def predict(sample, k=3):
          distances = np.linalg.norm((X - mean) / std - (sample - mean) / std, axis=1)
          nearest = np.argsort(distances)[:k]          # positions of the k closest
          votes = [y[i] for i in nearest]
          return max(set(votes), key=votes.count), votes

      print(predict(np.array([155, 7])))
      print(predict(np.array([130, 4])))
    `,
  },
  'python-ml-overfitting': {
    code: python`
      import numpy as np

      rng = np.random.default_rng(1)
      x = np.linspace(-1, 1, 20)
      y = 2 * x + rng.normal(0, 0.4, 20)      # really a line, plus noise
      x_train, y_train = x[::2], y[::2]       # every second point for training
      x_test, y_test = x[1::2], y[1::2]       # the rest stays unseen

      print("degree   training   test")
      for degree in [0, 1, 3, 9]:
          curve = np.polyfit(x_train, y_train, degree)
          mse = lambda a, b: ((np.polyval(curve, a) - b) ** 2).mean()
          print(f"{degree:>6}   {mse(x_train, y_train):8.3f}   {mse(x_test, y_test):.3f}")
    `,
  },
  'python-ml-bewerten': {
    code: python`
      # 1 = fraud, 0 = normal. Only 5 of 100 payments are fraud.
      truth = [1] * 5 + [0] * 95
      lazy = [0] * 100                          # "nothing is ever fraud"
      model = [1, 1, 1, 0, 0] + [1] * 2 + [0] * 93

      def report(name, prediction):
          pairs = list(zip(truth, prediction))
          hits = pairs.count((1, 1))
          correct = sum(t == p for t, p in pairs)
          alarms = sum(prediction)
          precision = hits / alarms if alarms else 0   # how many alarms were right?
          recall = hits / sum(truth)                   # how much fraud was found?
          print(f"{name:<6} accuracy {correct / len(pairs):.0%}  precision {precision:.0%}  recall {recall:.0%}")

      report("lazy", lazy)
      report("model", model)
    `,
  },
  'python-ml-uebung': {
    code: python`
      import numpy as np

      # Write fit(x, y): it finds the line  y = w * x + b  with gradient descent
      # and returns (w, b). Start with w = 0 and b = 0.
      #
      #   error       = prediction - y
      #   gradient_w  = 2 * mean(error * x)
      #   gradient_b  = 2 * mean(error)

      def fit(x, y, learning_rate=0.05, epochs=2000):
          w, b = 0.0, 0.0
          return w, b

      x = np.array([0.0, 1.0, 2.0, 3.0])
      y = 3 * x + 1
      print(fit(x, y))
    `,
    solution: python`
      import numpy as np

      def fit(x, y, learning_rate=0.05, epochs=2000):
          w, b = 0.0, 0.0
          for _ in range(epochs):
              error = w * x + b - y
              w -= learning_rate * 2 * (error * x).mean()
              b -= learning_rate * 2 * error.mean()
          return w, b

      x = np.array([0.0, 1.0, 2.0, 3.0])
      y = 3 * x + 1
      print(fit(x, y))
    `,
    tests: [
      { name: { de: 'Findet y = 3x + 1', en: 'Finds y = 3x + 1' }, expression: 'np.round(fit(np.array([0.0, 1.0, 2.0, 3.0]), np.array([1.0, 4.0, 7.0, 10.0])), 2)', expected: [3, 1] },
      { name: { de: 'Findet eine fallende Gerade', en: 'Finds a falling line' }, expression: 'np.round(fit(np.array([0.0, 1.0, 2.0]), np.array([5.0, 3.0, 1.0])), 2)', expected: [-2, 5] },
      { name: { de: 'Ein einziger Schritt stimmt', en: 'A single step is right' }, expression: 'fit(np.array([1.0, 2.0]), np.array([2.0, 4.0]), learning_rate=0.1, epochs=1)', expected: [1, 0.6] },
    ],
    hints: {
      de: ['Eine Schleife über `range(epochs)`. In jeder Runde zuerst `error = w * x + b - y`.', 'Berechne beide Gradienten aus **demselben** `error`, bevor du `w` und `b` änderst.', 'Ein Schritt bergab: `w -= learning_rate * gradient_w`'],
      en: ['A loop over `range(epochs)`. In every round first `error = w * x + b - y`.', 'Compute both gradients from the **same** `error`, before you change `w` and `b`.', 'One step downhill: `w -= learning_rate * gradient_w`'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  sklearn: python`
    from sklearn.model_selection import train_test_split
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler
    from sklearn.neighbors import KNeighborsClassifier

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)

    model = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=3))
    model.fit(X_train, y_train)          # learn
    model.predict(X_test)                # predict
    model.score(X_test, y_test)          # accuracy on unseen data
  `,
}
