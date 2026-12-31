import { python } from '../../learning/source'
import type { Baustein, PlaygroundDaten } from './types'

/**
 * Playground for part 13: real Python with NumPy. Every building block is complete on its own and
 * lands at the end of the program; what it needs is imported at the top.
 */

const b = (titelDe: string, titelEn: string, infoDe: string, infoEn: string, code: string, kapitel: string, importe?: string[]): Baustein => ({
  titel: { de: titelDe, en: titelEn },
  info: { de: infoDe, en: infoEn },
  code: '\n' + code,
  ort: 'ende',
  kapitel,
  importe,
})

const NUMPY = ['import numpy as np']
const ANTHROPIC = ['import anthropic']

export const pythonPlayground: PlaygroundDaten = {
  teil: 'python',
  mode: 'python',
  hinweis: {
    de: 'Echtes Python mit Standardbibliothek und NumPy. Dateien gibt es nur während eines Laufs, das Paket anthropic antwortet simuliert, und weitere Pakete lassen sich hier nicht installieren.',
    en: 'Real Python with the standard library and NumPy. Files only exist during a run, the anthropic package gives simulated answers, and other packages cannot be installed here.',
  },
  vorlagen: [
    {
      titel: { de: 'Erste Schritte', en: 'First steps' },
      info: { de: 'Eine Liste, eine Funktion und eine formatierte Ausgabe.', en: 'A list, a function and formatted output.' },
      code: python`
        # Real Python - click a building block on the left or just start typing
        def greet(name):
            return f"Hello, {name}!"

        for person in ["Ada", "Grace", "Alan"]:
            print(greet(person))
      `,
    },
    {
      titel: { de: 'Ein Modell trainieren', en: 'Train a model' },
      info: { de: 'Eine Gerade per Gradientenabstieg an verrauschte Daten anpassen.', en: 'Fit a line to noisy data with gradient descent.' },
      code: python`
        import numpy as np

        rng = np.random.default_rng(0)
        x = rng.uniform(0, 10, 50)
        y = 3 * x + 5 + rng.normal(0, 1, 50)

        w, b = 0.0, 0.0
        for epoch in range(2001):
            error = w * x + b - y
            w -= 0.01 * 2 * (error * x).mean()
            b -= 0.01 * 2 * error.mean()
            if epoch % 500 == 0:
                print(f"epoch {epoch:>4}   loss {(error ** 2).mean():8.3f}   y = {w:.2f}x + {b:.2f}")
      `,
    },
    {
      titel: { de: 'Kleiner Chatbot', en: 'Small chatbot' },
      info: { de: 'Ein Gespräch mit Gedächtnis über das simulierte Claude-Paket.', en: 'A conversation with memory, using the simulated Claude package.' },
      code: python`
        import anthropic

        client = anthropic.Anthropic()
        messages = []

        def say(text):
            messages.append({"role": "user", "content": text})
            response = client.messages.create(
                model="claude-opus-5-6", max_tokens=1000,
                system="You are a friendly tutor.", messages=messages)
            messages.append({"role": "assistant", "content": response.content})
            answer = next(b.text for b in response.content if b.type == "text")
            print(f"You:    {text}\nClaude: {answer}\n")

        say("My name is Ada.")
        say("What is Python?")
        say("What is my name?")
      `,
    },
  ],
  gruppen: [
    {
      titel: { de: 'Grundlagen', en: 'Basics' },
      bausteine: [
        b('f-String', 'f-string', 'Werte in Text einsetzen und formatieren', 'Put values into text and format them', 'price = 1234.5\nprint(f"Price: {price:,.2f} EUR")$0', 'python-variablen'),
        b('Bedingung', 'Condition', 'if, elif und else', 'if, elif and else', 'temperature = 21\nif temperature > 25:\n    print("hot")\nelif temperature > 15:\n    print("mild")\nelse:\n    print("cold")$0', 'python-kontrollfluss'),
        b('for mit enumerate', 'for with enumerate', 'Position und Wert in einer Schleife', 'Position and value in one loop', 'for number, color in enumerate(["red", "green", "blue"], start=1):\n    print(number, color)$0', 'python-kontrollfluss'),
        b('Funktion', 'Function', 'Mit Standardwert und Typangaben', 'With a default value and type hints', 'def power(base: float, exponent: int = 2) -> float:\n    return base ** exponent\n\nprint(power(5), power(2, exponent=10))$0', 'python-funktionen'),
        b('try / except', 'try / except', 'Einen erwarteten Fehler abfangen', 'Catch an expected error', 'try:\n    number = int("not a number")\nexcept ValueError as error:\n    print("Problem:", error)$0', 'python-dateien'),
      ],
    },
    {
      titel: { de: 'Daten', en: 'Data' },
      bausteine: [
        b('Comprehension', 'Comprehension', 'Filtern und umformen in einer Zeile', 'Filter and transform in one line', 'squares = [n * n for n in range(10) if n % 2 == 0]\nprint(squares)$0', 'python-listen'),
        b('Sortieren mit key', 'Sorting with key', 'Nach einem Teil der Daten sortieren', 'Sort by one part of the data', 'people = [("Ada", 36), ("Grace", 85), ("Alan", 41)]\nprint(sorted(people, key=lambda p: p[1], reverse=True))$0', 'python-funktionen'),
        b('Dictionary', 'Dictionary', 'Schlüssel und Werte durchlaufen', 'Loop over keys and values', 'stock = {"apples": 4, "pears": 0}\nfor fruit, amount in stock.items():\n    print(fruit, amount if amount else "sold out")$0', 'python-dicts'),
        b('Zählen', 'Counting', 'Die häufigsten Wörter mit Counter', 'The most frequent words with Counter', 'print(Counter("to be or not to be".split()).most_common(2))$0', 'python-dicts', ['from collections import Counter']),
        b('Dataclass', 'Dataclass', 'Eine Klasse, die Daten zusammenhält', 'A class that holds data together', '@dataclass\nclass Point:\n    x: float\n    y: float\n\nprint(Point(1, 2) == Point(1, 2), Point(3, 4))$0', 'python-klassen', ['from dataclasses import dataclass']),
        b('JSON-Datei', 'JSON file', 'Schreiben und wieder einlesen', 'Write it and read it back', 'with open("data.json", "w", encoding="utf-8") as file:\n    json.dump({"scores": [1, 2, 3]}, file)\nwith open("data.json", encoding="utf-8") as file:\n    print(json.load(file)["scores"])$0', 'python-dateien', ['import json']),
      ],
    },
    {
      titel: { de: 'NumPy & Lernen', en: 'NumPy & learning' },
      bausteine: [
        b('Array', 'Array', 'Tabelle, Shape und Mittelwert pro Spalte', 'A table, its shape and the mean per column', 'table = np.array([[1.0, 10.0], [3.0, 30.0]])\nprint(table.shape, table.mean(axis=0))$0', 'python-numpy', NUMPY),
        b('Maske', 'Mask', 'Nur passende Werte behalten', 'Keep only the matching values', 'values = np.array([3, -1, 7, -5])\nprint(values[values > 0])$0', 'python-numpy', NUMPY),
        b('Standardisieren', 'Standardize', 'Mittelwert 0, Streuung 1', 'Mean 0, spread 1', 'raw = np.array([[50.0, 1990.0], [80.0, 2010.0], [35.0, 1960.0]])\nprint(((raw - raw.mean(axis=0)) / raw.std(axis=0)).round(2))$0', 'python-daten', NUMPY),
        b('Softmax', 'Softmax', 'Punktzahlen zu Wahrscheinlichkeiten', 'Scores to probabilities', 'logits = np.array([2.0, 1.0, 0.1])\nexponentials = np.exp(logits - logits.max())\nprint((exponentials / exponentials.sum()).round(3))$0', 'python-netz', NUMPY),
        b('Kosinus-Ähnlichkeit', 'Cosine similarity', 'Wie ähnlich zeigen zwei Vektoren?', 'How similar are two vectors?', 'u, v = np.array([1.0, 2.0]), np.array([2.0, 3.5])\nprint(round(float(u @ v / (np.linalg.norm(u) * np.linalg.norm(v))), 3))$0', 'python-sprachmodelle', NUMPY),
      ],
    },
    {
      titel: { de: 'Sprachmodell (simuliert)', en: 'Language model (simulated)' },
      bausteine: [
        b('Anfrage', 'Request', 'Eine Frage stellen und den Text lesen', 'Ask a question and read the text', 'reply = anthropic.Anthropic().messages.create(\n    model="claude-opus-5-6",\n    max_tokens=1000,\n    messages=[{"role": "user", "content": "What is Python?"}],\n)\nprint(next(block.text for block in reply.content if block.type == "text"))$0', 'python-llm-api', ANTHROPIC),
        b('Werkzeug anbieten', 'Offer a tool', 'Das Modell bittet um einen Funktionsaufruf', 'The model asks for a function call', 'reply = anthropic.Anthropic().messages.create(\n    model="claude-opus-5-6",\n    max_tokens=1000,\n    tools=[{\n        "name": "get_weather",\n        "description": "Get the current weather in a city.",\n        "input_schema": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]},\n    }],\n    messages=[{"role": "user", "content": "What is the weather in Berlin?"}],\n)\nprint(reply.stop_reason, [block.input for block in reply.content if block.type == "tool_use"])$0', 'python-agent', ANTHROPIC),
      ],
    },
  ],
}
