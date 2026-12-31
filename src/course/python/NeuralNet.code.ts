import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.12 - Neural networks. */

export const examples = {
  'python-netz-neuron': {
    code: python`
      import numpy as np

      def sigmoid(z):
          return 1 / (1 + np.exp(-z))     # squeezes any number between 0 and 1

      # Should I go outside? Inputs: sun, rain (0 or 1)
      weights = np.array([4.0, -6.0])     # sun speaks for it, rain against it
      bias = -1.0                         # basic attitude: rather not

      for sun, rain in [(1, 0), (0, 0), (0, 1), (1, 1)]:
          z = np.array([sun, rain]) @ weights + bias
          print(f"sun={sun} rain={rain}   z={z:5.1f}   -> {sigmoid(z):.2f}")
    `,
  },
  'python-netz-aktivierung': {
    code: python`
      import numpy as np

      x = np.array([1.0, 2.0])
      W1 = np.array([[1.0, -1.0], [2.0, 0.5]])
      W2 = np.array([[1.0, 1.0], [0.0, 3.0]])

      # Two layers without an activation function ...
      print(W2 @ (W1 @ x))
      # ... are nothing more than ONE layer
      print((W2 @ W1) @ x)

      # ReLU: negative values become 0. That bend makes the difference.
      relu = lambda z: np.maximum(0, z)
      print(W2 @ relu(W1 @ x))
    `,
  },
  'python-netz-xor': {
    code: python`
      import numpy as np

      # XOR: 1 if exactly one input is 1. No single line can separate that.
      X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
      y = np.array([[0], [1], [1], [0]], dtype=float)

      rng = np.random.default_rng(0)
      W1, b1 = rng.normal(0, 1, (2, 8)), np.zeros(8)    # 2 inputs -> 8 neurons
      W2, b2 = rng.normal(0, 1, (8, 1)), np.zeros(1)    # 8 neurons -> 1 output
      sigmoid = lambda z: 1 / (1 + np.exp(-z))

      for epoch in range(2001):
          # forward: from the input to the prediction
          hidden = np.tanh(X @ W1 + b1)
          output = sigmoid(hidden @ W2 + b2)

          # backward: how much does each weight contribute to the error?
          d_output = (output - y) / len(X)
          d_hidden = d_output @ W2.T * (1 - hidden ** 2)

          # one step downhill
          W2 -= 0.5 * hidden.T @ d_output
          b2 -= 0.5 * d_output.sum(axis=0)
          W1 -= 0.5 * X.T @ d_hidden
          b1 -= 0.5 * d_hidden.sum(axis=0)

          if epoch % 500 == 0:
              loss = -(y * np.log(output) + (1 - y) * np.log(1 - output)).mean()
              print(f"epoch {epoch:>4}   loss {loss:.4f}")

      print(output.round(2).ravel())
    `,
  },
  'python-netz-softmax': {
    code: python`
      import numpy as np

      def softmax(z):
          e = np.exp(z - z.max())    # subtracting the maximum avoids huge numbers
          return e / e.sum()

      classes = ["cat", "dog", "bird"]
      scores = np.array([2.0, 1.0, -1.0])     # raw output of the last layer
      probabilities = softmax(scores)

      for name, p in zip(classes, probabilities):
          print(f"{name:<5} {p:6.1%}  {'#' * round(p * 30)}")
      print("sum:", probabilities.sum().round(6))

      # Loss: how surprised is the model by the right answer?
      for name, p in zip(classes, probabilities):
          print(f"if it was a {name}: loss {-np.log(p):.2f}")
    `,
  },
  'python-netz-klassen': {
    code: python`
      import numpy as np

      # Three clouds of points, 40 points each - which cloud does a point belong to?
      rng = np.random.default_rng(3)
      centers = np.array([[0, 2], [2, -1], [-2, -1]])
      y = np.repeat([0, 1, 2], 40)
      X = centers[y] + rng.normal(0, 0.8, (120, 2))
      order = rng.permutation(120)
      train, test = order[:90], order[90:]

      W1, b1 = rng.normal(0, 0.5, (2, 16)), np.zeros(16)
      W2, b2 = rng.normal(0, 0.5, (16, 3)), np.zeros(3)

      def forward(X):
          hidden = np.maximum(0, X @ W1 + b1)
          z = hidden @ W2 + b2
          e = np.exp(z - z.max(axis=1, keepdims=True))
          return hidden, e / e.sum(axis=1, keepdims=True)

      target = np.eye(3)[y[train]]          # one-hot: 1 -> [0, 1, 0]
      for epoch in range(300):
          hidden, p = forward(X[train])
          d2 = (p - target) / len(train)
          d1 = d2 @ W2.T * (hidden > 0)
          W2 -= 0.5 * hidden.T @ d2
          b2 -= 0.5 * d2.sum(axis=0)
          W1 -= 0.5 * X[train].T @ d1
          b1 -= 0.5 * d1.sum(axis=0)

      for name, part in [("training", train), ("test", test)]:
          hits = forward(X[part])[1].argmax(axis=1) == y[part]
          print(f"{name:<9} {hits.mean():.0%} of {len(part)} points")
      print("parameters:", sum(p.size for p in (W1, b1, W2, b2)))
    `,
  },
  'python-netz-uebung': {
    code: python`
      import numpy as np

      # 1. relu(z)            negative numbers become 0, the rest stays
      # 2. softmax(z)         probabilities that add up to 1
      # 3. predict(x, ...)    a complete network:
      #       hidden = relu(x @ W1 + b1)
      #       result = softmax(hidden @ W2 + b2)
      #    It returns the index of the most likely class.

      def relu(z):
          return z

      def softmax(z):
          return z

      def predict(x, W1, b1, W2, b2):
          return 0
    `,
    solution: python`
      import numpy as np

      def relu(z):
          return np.maximum(0, z)

      def softmax(z):
          e = np.exp(z - np.max(z))
          return e / e.sum()

      def predict(x, W1, b1, W2, b2):
          hidden = relu(x @ W1 + b1)
          return int(np.argmax(softmax(hidden @ W2 + b2)))

      print(relu(np.array([-1.0, 2.0])), softmax(np.array([1.0, 1.0])))
    `,
    tests: [
      { name: { de: 'relu schneidet Negatives ab', en: 'relu cuts off negative values' }, expression: 'relu(np.array([-3.0, 0.0, 2.5]))', expected: [0, 0, 2.5] },
      { name: { de: 'softmax: gleiche Werte, gleiche Anteile', en: 'softmax: equal values, equal shares' }, expression: 'softmax(np.array([1.0, 1.0, 1.0, 1.0]))', expected: [0.25, 0.25, 0.25, 0.25] },
      { name: { de: 'softmax verträgt große Zahlen', en: 'softmax copes with large numbers' }, expression: 'softmax(np.array([1000.0, 1000.0]))', expected: [0.5, 0.5] },
      { name: { de: 'predict wählt die richtige Klasse', en: 'predict picks the right class' }, expression: '[predict(np.array(x), np.array([[1.0, -1.0], [-1.0, 1.0]]), np.zeros(2), np.array([[0.0, 2.0], [3.0, 0.0]]), np.array([0.0, 0.1])) for x in ([2.0, 0.0], [0.0, 2.0])]', expected: [1, 0] },
    ],
    hints: {
      de: ['`np.maximum(0, z)` vergleicht jedes Element mit 0.', '`np.exp(1000)` ist unendlich. Zieh vorher das Maximum ab: `np.exp(z - np.max(z))` - das Ergebnis bleibt gleich.', '`np.argmax(…)` liefert die Position der größten Wahrscheinlichkeit.'],
      en: ['`np.maximum(0, z)` compares every element with 0.', '`np.exp(1000)` is infinite. Subtract the maximum first: `np.exp(z - np.max(z))` - the result stays the same.', '`np.argmax(…)` returns the position of the highest probability.'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  pytorch: python`
    import torch
    from torch import nn

    model = nn.Sequential(nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 1))
    loss_function = nn.BCEWithLogitsLoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=0.05)

    for epoch in range(500):
        loss = loss_function(model(X), y)   # forward
        optimizer.zero_grad()
        loss.backward()                     # backpropagation - computed automatically
        optimizer.step()                    # one step downhill
  `,
}
