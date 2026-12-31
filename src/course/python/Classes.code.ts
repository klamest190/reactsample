import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.7 - Classes and dataclasses. */

export const examples = {
  'python-klassen-einstieg': {
    code: python`
      class Conversation:
          def __init__(self, title):     # runs when an object is created
              self.title = title         # attributes belong to the object
              self.messages = []

          def add(self, role, text):
              self.messages.append((role, text))

      chat = Conversation("First steps")   # no "new"
      chat.add("user", "Hi!")              # self is passed automatically
      chat.add("assistant", "Hello!")
      print(chat.title, len(chat.messages))
    `,
  },
  'python-klassen-self': {
    code: python`
      class Counter:
          def __init__(self):
              self.value = 0

          def increase(self):
              self.value += 1

      a = Counter()
      b = Counter()
      a.increase()
      a.increase()
      print(a.value, b.value)   # every object has its own value

      Counter.increase(b)       # this is what b.increase() really does
      print(b.value)
    `,
  },
  'python-klassen-dunder': {
    code: python`
      class Dataset:
          def __init__(self, rows):
              self.rows = rows

          def __repr__(self):              # what print() and the console show
              return f"Dataset({len(self.rows)} rows)"

          def __len__(self):               # len(data)
              return len(self.rows)

          def __getitem__(self, index):    # data[0] - and even for loops
              return self.rows[index]

      data = Dataset(["a", "b", "c"])
      print(data, len(data), data[0])
      for row in data:
          print(row)
    `,
  },
  'python-klassen-dataclass': {
    code: python`
      from dataclasses import dataclass, field

      @dataclass
      class Message:
          role: str
          text: str
          tags: list[str] = field(default_factory=list)   # a new list for every object

      a = Message("user", "Hi")
      print(a)                              # __repr__ is included ...
      print(a == Message("user", "Hi"))     # ... and so is the comparison
      a.tags.append("greeting")
      print(a.tags, Message("user", "Bye").tags)
    `,
  },
  'python-klassen-vererbung': {
    code: python`
      class Model:
          def __init__(self, name):
              self.name = name

          def predict(self, x):
              raise NotImplementedError

          def report(self, x):
              print(f"{self.name}: {self.predict(x)}")

      class AlwaysYes(Model):
          def predict(self, x):
              return "yes"

      class Threshold(Model):
          def __init__(self, name, limit):
              super().__init__(name)      # let the parent class do its part
              self.limit = limit

          def predict(self, x):
              return "yes" if x > self.limit else "no"

      for model in [AlwaysYes("baseline"), Threshold("rule", 5)]:
          model.report(3)
    `,
  },
  'python-klassen-uebung': {
    code: python`
      # A tokenizer turns words into numbers. Complete the class:
      #   encode("the cat")   -> [0, 1]   every NEW word gets the next free number
      #   encode("the dog")   -> [0, 2]   "the" keeps its number
      #   decode([1, 0])      -> "cat the"
      #   len(tokenizer)      -> how many words it knows

      class Tokenizer:
          def __init__(self):
              self.ids = {}   # word -> number

          def encode(self, text):
              return []
    `,
    solution: python`
      class Tokenizer:
          def __init__(self):
              self.ids = {}   # word -> number

          def encode(self, text):
              result = []
              for word in text.split():
                  if word not in self.ids:
                      self.ids[word] = len(self.ids)
                  result.append(self.ids[word])
              return result

          def decode(self, ids):
              words = {number: word for word, number in self.ids.items()}
              return " ".join(words[i] for i in ids)

          def __len__(self):
              return len(self.ids)

      tokenizer = Tokenizer()
      print(tokenizer.encode("the cat"), tokenizer.encode("the dog"), tokenizer.decode([1, 0]))
    `,
    tests: [
      { name: { de: 'encode vergibt Nummern', en: 'encode hands out numbers' }, expression: 'Tokenizer().encode("a b a")', expected: [0, 1, 0] },
      { name: { de: 'Bekannte Wörter behalten ihre Nummer', en: 'Known words keep their number' }, expression: '(lambda t: [t.encode("the cat"), t.encode("the dog")])(Tokenizer())', expected: [[0, 1], [0, 2]] },
      { name: { de: 'decode dreht es um', en: 'decode reverses it' }, expression: '(lambda t: (t.encode("the cat"), t.decode([1, 0]))[1])(Tokenizer())', expected: 'cat the' },
      { name: { de: 'len() zählt die Wörter', en: 'len() counts the words' }, expression: '(lambda t: (t.encode("x y x z"), len(t))[1])(Tokenizer())', expected: 3 },
    ],
    hints: {
      de: ['Die nächste freie Nummer ist immer `len(self.ids)`.', 'Für `decode` brauchst du die umgekehrte Zuordnung: `{number: word for word, number in self.ids.items()}`.', '`len(tokenizer)` ruft die Methode `__len__(self)` auf.'],
      en: ['The next free number is always `len(self.ids)`.', 'For `decode` you need the mapping the other way round: `{number: word for word, number in self.ids.items()}`.', '`len(tokenizer)` calls the method `__len__(self)`.'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  property: python`
    class Rectangle:
        def __init__(self, width, height):
            self.width = width
            self.height = height

        @property
        def area(self):                 # computed, but read like an attribute
            return self.width * self.height

    print(Rectangle(3, 4).area)         # 12 - without ()
  `,
}
