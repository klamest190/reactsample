import type { CodeExample } from '../../learning/jsSandbox'
import { python } from '../../learning/source'

/** Code for chapter 13.14 - Using a language model via API. The answers are simulated (src/python/anthropic_stub.py). */

export const examples = {
  'python-llm-api-einstieg': {
    code: python`
      import anthropic

      client = anthropic.Anthropic()    # reads the key from ANTHROPIC_API_KEY

      response = client.messages.create(
          model="claude-opus-5-6",
          max_tokens=1000,
          messages=[{"role": "user", "content": "What is Python?"}],
      )

      for block in response.content:
          if block.type == "text":
              print(block.text)
    `,
  },
  'python-llm-api-antwort': {
    code: python`
      import anthropic

      client = anthropic.Anthropic()
      question = [{"role": "user", "content": "What is the capital of France?"}]

      response = client.messages.create(model="claude-opus-5-6", max_tokens=1000, messages=question)
      print([block.type for block in response.content])
      print(response.stop_reason)
      print(response.usage)

      # Too few tokens: the answer breaks off in the middle
      short = client.messages.create(model="claude-opus-5-6", max_tokens=5, messages=question)
      print(short.content[-1].text)
      print(short.stop_reason)
    `,
  },
  'python-llm-api-system': {
    code: python`
      import anthropic

      client = anthropic.Anthropic()

      def ask(question, system=""):
          response = client.messages.create(
              model="claude-opus-5-6",
              max_tokens=1000,
              system=system,
              messages=[{"role": "user", "content": question}],
          )
          return next(b.text for b in response.content if b.type == "text")

      question = "What is the capital of France?"
      print(ask(question))
      print(ask(question, system="Answer in one sentence."))
      print(ask(question, system="You are a pirate. Answer in one sentence."))
    `,
  },
  'python-llm-api-verlauf': {
    code: python`
      import anthropic

      client = anthropic.Anthropic()

      def send(messages):
          return client.messages.create(model="claude-opus-5-6", max_tokens=1000, messages=messages)

      def text(response):
          return next(b.text for b in response.content if b.type == "text")

      # Two separate requests: the model remembers nothing
      send([{"role": "user", "content": "My name is Ada."}])
      print(text(send([{"role": "user", "content": "What is my name?"}])))

      # The whole conversation in one request
      messages = [{"role": "user", "content": "My name is Ada."}]
      response = send(messages)
      messages.append({"role": "assistant", "content": response.content})
      messages.append({"role": "user", "content": "What is my name?"})
      print(text(send(messages)))
    `,
  },
  'python-llm-api-kosten': {
    code: python`
      # Dollars per million tokens: (input, output) - as of December 2026
      PRICES = {
          "claude-opus-5-6": (4, 20),
          "claude-sonnet-5-6": (2, 10),
      }

      def cost(model, input_tokens, output_tokens):
          price_in, price_out = PRICES[model]
          return (input_tokens * price_in + output_tokens * price_out) / 1_000_000

      # A support assistant: 2,000 requests a day, 1,500 tokens in, 300 out
      for model in PRICES:
          per_request = cost(model, 1500, 300)
          print(f"{model:<18} {per_request:.4f} $ per request, {per_request * 2000 * 30:,.0f} $ a month")

      # A long chat: every request sends the whole history again
      history = 0
      for turn in range(1, 21):
          history += 200                 # 200 new tokens per turn
      total = sum(200 * turn for turn in range(1, 21))
      print(f"after 20 turns: {history} tokens of history, but {total:,} tokens sent")
    `,
  },
  'python-llm-api-prompt': {
    code: python`
      import anthropic

      client = anthropic.Anthropic()

      SYSTEM = """You sort customer reviews.
      Reply with exactly one word: positive, negative or neutral."""

      reviews = [
          "Fast delivery, I love it!",
          "Arrived broken and support is slow.",
          "It is a keyboard.",
      ]

      for review in reviews:
          response = client.messages.create(
              model="claude-haiku-5-5",      # small and cheap - enough for a simple task
              max_tokens=1000,
              system=SYSTEM,
              messages=[{"role": "user", "content": f"<review>{review}</review>"}],
          )
          answer = next(b.text for b in response.content if b.type == "text")
          print(f"{answer:<9} {review}")
    `,
  },
  'python-llm-api-schema': {
    code: python`
      import json
      import anthropic

      client = anthropic.Anthropic()

      SCHEMA = {
          "type": "object",
          "properties": {
              "name": {"type": "string"},
              "email": {"type": "string"},
              "mood": {"type": "string", "enum": ["positive", "neutral", "negative"]},
          },
          "required": ["name", "email", "mood"],
          "additionalProperties": False,
      }

      mail = "Hello, I am Grace Hopper (grace@example.com). My order arrived damaged."

      response = client.messages.create(
          model="claude-opus-5-6",
          max_tokens=1000,
          messages=[{"role": "user", "content": f"Extract the contact and the mood: {mail}"}],
          output_config={"format": {"type": "json_schema", "schema": SCHEMA}},
      )

      text = next(b.text for b in response.content if b.type == "text")
      data = json.loads(text)          # now an ordinary dictionary
      print(data["name"], data["email"], data["mood"], sep=" | ")
    `,
  },
  'python-llm-api-fehler': {
    code: python`
      import anthropic

      client = anthropic.Anthropic()

      def ask(question, model="claude-opus-5-6", max_tokens=1000):
          try:
              response = client.messages.create(
                  model=model,
                  max_tokens=max_tokens,
                  messages=[{"role": "user", "content": question}],
              )
          except anthropic.APIStatusError as error:
              return f"[API error {error.status_code}]"

          if response.stop_reason == "refusal":
              return "[The model declined to answer]"
          answer = next((b.text for b in response.content if b.type == "text"), "")
          if response.stop_reason == "max_tokens":
              answer += " [cut off]"
          return answer

      print(ask("What is Python?"))
      print(ask("What is Python?", max_tokens=6))
      print(ask("What is Python?", model="claude-1"))
    `,
  },
  'python-llm-api-uebung': {
    code: python`
      import anthropic

      client = anthropic.Anthropic()

      # Build a chat that remembers the conversation:
      #   chat = Chat(system="...")
      #   chat.send("My name is Ada.")     returns the answer as text
      #   chat.send("What is my name?")    -> "Your name is Ada."
      # chat.tokens counts all input and output tokens of the conversation.

      class Chat:
          def __init__(self, system=""):
              self.system = system
              self.messages = []
              self.tokens = 0

          def send(self, text):
              return ""
    `,
    solution: python`
      import anthropic

      client = anthropic.Anthropic()

      class Chat:
          def __init__(self, system=""):
              self.system = system
              self.messages = []
              self.tokens = 0

          def send(self, text):
              self.messages.append({"role": "user", "content": text})
              response = client.messages.create(
                  model="claude-opus-5-6",
                  max_tokens=1000,
                  system=self.system,
                  messages=self.messages,
              )
              self.messages.append({"role": "assistant", "content": response.content})
              self.tokens += response.usage.input_tokens + response.usage.output_tokens
              return next(b.text for b in response.content if b.type == "text")

      chat = Chat()
      print(chat.send("My name is Ada."))
      print(chat.send("What is my name?"), chat.tokens)
    `,
    tests: [
      { name: { de: 'send liefert die Antwort als Text', en: 'send returns the answer as text' }, expression: 'Chat().send("My name is Ada.")', expected: 'Nice to meet you, Ada!' },
      { name: { de: 'Der Chat erinnert sich', en: 'The chat remembers' }, expression: '(lambda c: [c.send("My name is Grace."), c.send("What is my name?")][1])(Chat())', expected: 'Your name is Grace.' },
      { name: { de: 'Der Verlauf wechselt zwischen user und assistant', en: 'The history alternates between user and assistant' }, expression: '(lambda c: (c.send("Hi"), c.send("Bye"), [m["role"] for m in c.messages])[2])(Chat())', expected: ['user', 'assistant', 'user', 'assistant'] },
      { name: { de: 'Der System-Prompt wirkt', en: 'The system prompt has an effect' }, expression: 'Chat(system="You are a pirate.").send("My name is Ada.").startswith("Arr!")' },
      { name: { de: 'tokens zählt mit', en: 'tokens keeps count' }, expression: '(lambda c: (c.send("Hi"), c.tokens > 0)[1])(Chat())' },
    ],
    hints: {
      de: ['Reihenfolge in `send`: Frage an `self.messages` anhängen, Anfrage schicken, Antwort anhängen, Text zurückgeben.', 'Als Antwort hängst du die ganze Liste an: `{"role": "assistant", "content": response.content}`.', 'Die Tokens stehen in `response.usage.input_tokens` und `response.usage.output_tokens`.'],
      en: ['Order inside `send`: append the question to `self.messages`, send the request, append the answer, return the text.', 'Append the whole list as the answer: `{"role": "assistant", "content": response.content}`.', 'The tokens are in `response.usage.input_tokens` and `response.usage.output_tokens`.'],
    },
  },
} satisfies Record<string, CodeExample>

export const codeBloecke = {
  einrichten: python`
    pip install anthropic
    export ANTHROPIC_API_KEY="..."     # from the Claude Console - never into the code, never into Git
    python main.py
  `,
  streaming: python`
    with client.messages.stream(
        model="claude-opus-5-6",
        max_tokens=1000,
        messages=[{"role": "user", "content": "Tell me a story"}],
    ) as stream:
        for text in stream.text_stream:
            print(text, end="", flush=True)     # appears piece by piece
  `,
}
