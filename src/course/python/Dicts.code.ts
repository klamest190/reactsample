import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.6 - Dictionaries and sets. */

export const examples = {
  'python-dicts-einstieg': {
    code: python`
      user = {"name": "Ada", "age": 36, "skills": ["math", "logic"]}

      print(user["name"])
      user["age"] = 37            # change
      user["city"] = "London"     # add
      del user["skills"]          # remove
      print(user)

      for key, value in user.items():
          print(key, "=", value)
    `,
  },
  'python-dicts-get': {
    code: python`
      prices = {"apple": 0.5, "pear": 0.8}

      print(prices.get("mango"))        # None instead of an error
      print(prices.get("mango", 0))     # with a value of your own
      print("apple" in prices)          # asks for the KEY

      # Two dictionaries: the right one wins
      defaults = {"temperature": 1.0, "max_tokens": 1024}
      print(defaults | {"max_tokens": 50})

      # A dictionary comprehension
      print({name: round(price * 1.19, 2) for name, price in prices.items()})
    `,
  },
  'python-dicts-zaehlen': {
    code: python`
      from collections import Counter, defaultdict

      text = "the cat and the dog and the bird"

      counts = {}
      for word in text.split():
          counts[word] = counts.get(word, 0) + 1
      print(counts)

      print(Counter(text.split()).most_common(2))   # the same, ready-made

      groups = defaultdict(list)                    # missing keys start as an empty list
      for word in text.split():
          groups[len(word)].append(word)
      print(dict(groups))
    `,
  },
  'python-dicts-verschachtelt': {
    code: python`
      # This is what the answer of a language model looks like (shortened)
      response = {
          "model": "claude-opus-5-6",
          "content": [
              {"type": "thinking", "thinking": ""},
              {"type": "text", "text": "Hello Ada!"},
          ],
          "usage": {"input_tokens": 12, "output_tokens": 5},
      }

      print(response["usage"]["output_tokens"])

      # Step by step from the outside in: list -> dictionary -> value
      texts = [block["text"] for block in response["content"] if block["type"] == "text"]
      print(texts[0])
    `,
  },
  'python-dicts-sets': {
    code: python`
      train = {"a", "b", "c"}
      test = {"c", "d"}

      print(sorted(train | test))   # union
      print(train & test)           # intersection: in both - bad for training data!
      print(sorted(train - test))   # only in the left one

      words = ["yes", "no", "yes", "maybe"]
      print(len(set(words)))        # how many different ones?
      print(sorted(set(words)))     # sets have no order - sort them for the output
    `,
  },
  'python-dicts-uebung': {
    code: python`
      messages = [
          {"role": "user", "content": "Hi", "tokens": 3},
          {"role": "assistant", "content": "Hello! How can I help?", "tokens": 9},
          {"role": "user", "content": "Explain dictionaries", "tokens": 5},
          {"role": "assistant", "content": "They map keys to values.", "tokens": 11},
      ]

      # Write tokens_per_role(messages). It adds up the tokens for every role:
      #   {"user": 8, "assistant": 20}
      # A message without "tokens" counts as 0.

      def tokens_per_role(messages):
          return {}
    `,
    solution: python`
      messages = [
          {"role": "user", "content": "Hi", "tokens": 3},
          {"role": "assistant", "content": "Hello! How can I help?", "tokens": 9},
          {"role": "user", "content": "Explain dictionaries", "tokens": 5},
          {"role": "assistant", "content": "They map keys to values.", "tokens": 11},
      ]

      def tokens_per_role(messages):
          totals = {}
          for message in messages:
              role = message["role"]
              totals[role] = totals.get(role, 0) + message.get("tokens", 0)
          return totals

      print(tokens_per_role(messages))
    `,
    tests: [
      { name: { de: 'Summe pro Rolle', en: 'Total per role' }, expression: 'tokens_per_role(messages)', expected: { user: 8, assistant: 20 } },
      { name: { de: 'Fehlende tokens zählen als 0', en: 'Missing tokens count as 0' }, expression: 'tokens_per_role([{"role": "user", "content": "x"}])', expected: { user: 0 } },
      { name: { de: 'Leere Liste, leeres Ergebnis', en: 'Empty list, empty result' }, expression: 'tokens_per_role([])', expected: {} },
    ],
    hints: {
      de: ['Fang mit einem leeren Dictionary an und lauf mit `for message in messages` darüber.', 'Beim Zählen hilft `get` mit Startwert: `totals.get(role, 0) + …`', 'Auch die Tokens liest du mit `get`: `message.get("tokens", 0)`.'],
      en: ['Start with an empty dictionary and loop with `for message in messages`.', '`get` with a start value helps with counting: `totals.get(role, 0) + …`', 'Read the tokens with `get` as well: `message.get("tokens", 0)`.'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  zugriff: python`
    user["email"]             # KeyError if the key is missing - good when it MUST be there
    user.get("email")         # None if it is missing - good when it MAY be missing
    user.get("email", "-")    # a value of your own
  `,
}
