import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.13 - How language models work. */

export const examples = {
  'python-sprachmodelle-bigramm': {
    code: python`
      import random
      from collections import Counter, defaultdict

      text = """the cat sat on the mat . the dog sat on the rug .
      the cat saw the dog . the dog saw the bird . the bird sat on the mat ."""
      words = text.split()

      # Training: which word follows which - and how often?
      following = defaultdict(Counter)
      for current, after in zip(words, words[1:]):
          following[current][after] += 1
      print("after 'the':", dict(following["the"]))

      # Generating: always draw the next word, then continue from there
      def generate(word):
          sentence = [word]
          while word != "." and len(sentence) < 15:
              options = following[word]
              word = random.choices(list(options), weights=options.values())[0]
              sentence.append(word)
          return " ".join(sentence)

      random.seed(2)
      for _ in range(3):
          print(generate("the"))
    `,
  },
  'python-sprachmodelle-tokens': {
    code: python`
      from collections import Counter

      # Byte pair encoding: join the most frequent neighbors, again and again
      words = [list(w) for w in ["lower", "lowest", "newer", "newest", "low", "new"]]

      for step in range(5):
          pairs = Counter((a, b) for w in words for a, b in zip(w, w[1:]))
          (a, b), count = pairs.most_common(1)[0]
          print(f"join {a!r} + {b!r}   ({count} times)")
          for w in words:
              i = 0
              while i < len(w) - 1:
                  if w[i] == a and w[i + 1] == b:
                      w[i:i + 2] = [a + b]
                  i += 1

      print(words)
    `,
  },
  'python-sprachmodelle-temperatur': {
    code: python`
      import numpy as np

      # Raw scores for the next word after "The sky is"
      words = ["blue", "clear", "grey", "falling"]
      scores = np.array([4.0, 3.0, 2.5, 0.5])

      def probabilities(scores, temperature):
          z = scores / temperature
          e = np.exp(z - z.max())
          return e / e.sum()

      print("            ", *[f"{w:>8}" for w in words])
      for temperature in [0.2, 1.0, 3.0]:
          p = probabilities(scores, temperature)
          print(f"T = {temperature}     ", *[f"{x:8.1%}" for x in p])
    `,
  },
  'python-sprachmodelle-embeddings': {
    code: python`
      import numpy as np

      # Tiny made-up vectors: [animal, vehicle, size, wild]
      vectors = {
          "cat":   np.array([0.9, 0.0, 0.2, 0.3]),
          "tiger": np.array([0.9, 0.0, 0.7, 0.9]),
          "dog":   np.array([0.9, 0.1, 0.3, 0.2]),
          "car":   np.array([0.0, 0.9, 0.6, 0.0]),
          "truck": np.array([0.0, 0.9, 0.9, 0.1]),
      }

      def cosine(a, b):
          return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

      def most_similar(word):
          others = [(cosine(vectors[word], v), w) for w, v in vectors.items() if w != word]
          return sorted(others, reverse=True)

      for word in ["cat", "car"]:
          print(word, "->", ", ".join(f"{w} {score:.2f}" for score, w in most_similar(word)))
    `,
  },
  'python-sprachmodelle-attention': {
    code: python`
      import numpy as np

      def softmax(z):
          e = np.exp(z - z.max(axis=-1, keepdims=True))
          return e / e.sum(axis=-1, keepdims=True)

      words = ["river", "bank", "money"]
      x = np.array([[1.0, 0.0],     # river: nature
                    [0.5, 0.5],     # bank:  could be either
                    [0.0, 1.0]])    # money: finance

      def attention(x):
          scores = x @ x.T / np.sqrt(x.shape[1])   # how well does every word match every other?
          weights = softmax(scores * 4)            # one row per word, adds up to 1 (* 4: clearer)
          return weights, weights @ x              # mix the vectors accordingly

      # "bank" next to "river" - and "bank" next to "money"
      for pair in ([0, 1], [2, 1]):
          weights, mixed = attention(x[pair])
          print(words[pair[0]], "+ bank -> bank becomes", mixed[1].round(2))
    `,
  },
  'python-sprachmodelle-uebung': {
    code: python`
      # Write next_word(text, word): it returns a dictionary with the probability
      # of every word that follows "word" in the text.
      #   next_word("a b a c a b", "a")   -> {"b": 0.666..., "c": 0.333...}
      # Upper and lower case should make no difference.
      # If the word never occurs, or nothing follows it, the dictionary is empty.

      def next_word(text, word):
          return {}
    `,
    solution: python`
      from collections import Counter

      def next_word(text, word):
          words = text.lower().split()
          counts = Counter(b for a, b in zip(words, words[1:]) if a == word.lower())
          total = sum(counts.values())
          return {w: n / total for w, n in counts.items()}

      print(next_word("a b a c a b", "a"))
    `,
    tests: [
      { name: { de: 'Anteile stimmen', en: 'The shares are right' }, expression: 'next_word("a b a c a b", "a")', expected: { b: 0.6666666667, c: 0.3333333333 } },
      { name: { de: 'Groß- und Kleinschreibung ist egal', en: 'Upper and lower case make no difference' }, expression: 'next_word("The cat the dog", "THE")', expected: { cat: 0.5, dog: 0.5 } },
      { name: { de: 'Letztes Wort: nichts folgt', en: 'Last word: nothing follows' }, expression: 'next_word("one two", "two") == {} and next_word("a b", "a") == {"b": 1}' },
    ],
    hints: {
      de: ['Bring Text und Wort zuerst auf Kleinbuchstaben: `text.lower().split()`.', 'Paare aus Wort und Nachfolger liefert `zip(words, words[1:])`.', 'Zähle die Nachfolger mit `Counter` und teile jede Anzahl durch die Summe.'],
      en: ['Turn text and word into lower case first: `text.lower().split()`.', '`zip(words, words[1:])` gives you pairs of a word and its successor.', 'Count the successors with `Counter` and divide every count by the total.'],
    },
  },
} satisfies Record<string, CodeExample>
