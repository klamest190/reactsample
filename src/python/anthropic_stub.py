"""A stand-in for the `anthropic` package - parts of the real interface, simulated answers.

The course has no API key and no network, so there is no language model behind this. What is real is
the shape: parameters, content blocks, stop reasons, usage and the errors an invalid request gets.
The answers come from simple rules (see _answer) and are the same on every run.

Checked against platform.claude.com/docs in December 2026: thinking blocks come first in `content`,
sampling parameters such as `temperature` are rejected, a prefilled assistant turn as well.
"""

import json
import re
from dataclasses import dataclass, field

MODELS = ("claude-fable-5-2", "claude-opus-5-6", "claude-sonnet-5-6", "claude-haiku-5-5")


# --- Errors: the same names and hierarchy as in the SDK -------------------------------------

class AnthropicError(Exception):
    pass


class APIError(AnthropicError):
    pass


class APIStatusError(APIError):
    status_code = 500

    def __init__(self, message):
        super().__init__(f"Error code: {self.status_code} - {message}")
        self.message = message


class BadRequestError(APIStatusError):
    status_code = 400


class AuthenticationError(APIStatusError):
    status_code = 401


class NotFoundError(APIStatusError):
    status_code = 404


class RateLimitError(APIStatusError):
    status_code = 429


# --- Response objects ----------------------------------------------------------------------

@dataclass
class ThinkingBlock:
    thinking: str = ""
    signature: str = "simulated"
    type: str = "thinking"


@dataclass
class TextBlock:
    text: str
    type: str = "text"


@dataclass
class ToolUseBlock:
    id: str
    name: str
    input: dict
    type: str = "tool_use"


@dataclass
class Usage:
    input_tokens: int
    output_tokens: int


@dataclass
class MessageTokensCount:
    input_tokens: int


@dataclass
class Message:
    id: str
    model: str
    content: list
    stop_reason: str
    usage: Usage
    role: str = "assistant"
    type: str = "message"
    stop_sequence: str | None = None


# --- Reading the request ---------------------------------------------------------------------

STOP_WORDS = set(
    "a an and are as at be by can could did do does for from give has have how i in is it its me my of on or our "
    "please tell that the their there these this to use was we what when where which who why will with would you your".split()
)


def _tokens(text):
    """Roughly how a tokenizer cuts text: words, long words in pieces, punctuation on its own."""
    return re.findall(r"\s?\w{1,6}|\s?[^\w\s]|\s", text)


def _get(block, name, default=None):
    return block.get(name, default) if isinstance(block, dict) else getattr(block, name, default)


def _text(content):
    if isinstance(content, str):
        return content
    return "\n".join(_get(b, "text") or "" for b in content if _get(b, "type") == "text")


def _stem(word):
    return re.sub(r"(ing|ed|es|s)$", "", word) if len(word) > 4 else word


def _words(text):
    return {_stem(w) for w in re.findall(r"[a-z0-9]+", text.replace("_", " ").lower()) if w not in STOP_WORDS}


def _sentences(text):
    return [s.strip(" -\t") for s in re.split(r"(?<=[.!?])\s+|\n+", text) if s.strip(" -\t")]


def _sentiment(text):
    words = set(re.findall(r"[a-z]+", text.lower()))
    good = words & {"great", "love", "loved", "good", "excellent", "fast", "happy", "perfect", "nice", "amazing", "thanks", "helpful"}
    bad = words & {"bad", "broken", "slow", "terrible", "hate", "awful", "late", "worst", "refund", "angry", "crashes", "missing", "damaged"}
    return "positive" if len(good) > len(bad) else "negative" if bad else "neutral"


# --- Tools -----------------------------------------------------------------------------------

def _argument(name, schema, question):
    """A plausible value for one parameter - taken from the question, or None."""
    kind = schema.get("type", "string")
    if "enum" in schema:
        found = [v for v in schema["enum"] if str(v).lower() in question.lower()]
        return found[0] if found else None
    numbers = re.findall(r"-?\d+(?:\.\d+)?", question)
    if kind in ("integer", "number"):
        if not numbers:
            return None
        return float(numbers[0]) if "." in numbers[0] or kind == "number" else int(numbers[0])
    if kind == "boolean":
        return True
    if name in ("expression", "formula"):
        found = re.search(r"[\d(][\d\s.+\-*/()]*[\d)]", question)
        return found.group().strip() if found else None
    if re.search(r"id|number|code", name):
        found = re.search(r"\b[A-Z]+-?\d+\b|\b\d+\b", question)
        return found.group() if found else None
    if re.search(r"query|question|text|search|topic", name):
        return question.strip()
    quoted = re.search(r"[\"'“]([^\"'”]+)[\"'”]", question)
    if quoted:
        return quoted.group(1)
    names = [m.group() for m in re.finditer(r"(?<=[a-z,] )[A-Z][a-zäöüß]+(?: [A-Z][a-zäöüß]+)*", question)]
    return names[-1] if names else None


def _next_tool_calls(tools, question, used):
    calls = []
    asked = _words(question)
    for tool in tools:
        if tool["name"] in used:
            continue
        if not asked & _words(tool["name"] + " " + tool.get("description", "")):
            continue
        schema = tool.get("input_schema", {})
        values = {n: _argument(n, s, question) for n, s in schema.get("properties", {}).items()}
        if any(values.get(n) is None for n in schema.get("required", [])):
            continue
        calls.append((tool["name"], {n: v for n, v in values.items() if v is not None}))
    return calls


# --- Answers ---------------------------------------------------------------------------------

def _from_schema(schema, text):
    """Structured outputs: an object that follows the schema, filled from the text."""
    kind = schema.get("type")
    if "enum" in schema:
        options = schema["enum"]
        if _sentiment(text) in options:
            return _sentiment(text)
        return next((o for o in options if str(o).lower() in text.lower()), options[-1])
    if kind == "object":
        return {n: _field(n, s, text) for n, s in schema.get("properties", {}).items()}
    if kind == "array":
        return re.findall(r"#(\w+)", text)
    return _field("", schema, text)


def _field(name, schema, text):
    kind = schema.get("type")
    if "enum" in schema or kind in ("object", "array"):
        return _from_schema(schema, text)
    if kind in ("integer", "number"):
        found = re.search(r"\d+(?:\.\d+)?", text)
        value = float(found.group()) if found else 0
        return int(value) if kind == "integer" else value
    if kind == "boolean":
        return bool(_words(name) & _words(text))
    if "mail" in name:
        found = re.search(r"[\w.+-]+@[\w-]+\.\w+", text)
        return found.group() if found else ""
    if "name" in name:
        found = re.search(r"(?:name is|I am|I'm|from|by) ([A-Z]\w+(?: [A-Z]\w+)*)", text) or re.search(r"\b([A-Z]\w+ [A-Z]\w+)\b", text)
        return found.group(1) if found else ""
    return (_sentences(text) or [""])[-1]


def _from_context(context, question):
    """Retrieval: the sentence of the given text that shares most words with the question."""
    asked = _words(question)
    scored = [(len(asked & _words(s)), s) for s in _sentences(re.sub(r"<[^>]+>", "\n", context))]
    score, best = max(scored, key=lambda pair: pair[0], default=(0, ""))
    return best if score else "I can't find that in the context."


def _answer(system, messages):
    question = _text(messages[-1]["content"]).strip()
    prompt = f"{system}\n{question}"
    lower = question.lower()
    context = re.search(r"<(context|documents?)>(.*?)</\1>", prompt, re.S)
    if context:
        return _from_context(context.group(2), question.replace(context.group(), ""))
    if re.search(r"what('s| is) my name", lower):
        for message in reversed(messages[:-1]):
            found = re.search(r"my name is (\w+)", _text(message["content"]), re.I)
            if message["role"] == "user" and found:
                return f"Your name is {found.group(1)}."
        return "You have not told me your name in this conversation."
    if re.search(r"my name is (\w+)", question, re.I):
        return f"Nice to meet you, {re.search(r'my name is (\w+)', question, re.I).group(1)}!"
    if "positive" in prompt.lower() and "negative" in prompt.lower():
        return _sentiment(lower.replace("positive", "").replace("negative", ""))
    if "summar" in lower:
        body = question.split(":", 1)[-1] if ":" in question else question
        return (_sentences(body) or [""])[0]
    if "capital of france" in lower:
        return "The capital of France is Paris. It lies on the Seine and has about two million inhabitants."
    if "python" in lower:
        return "Python is a programming language that reads almost like English. It is popular for data, AI and automation."
    return f"This is the simulated model of the course. You wrote: {question}"


def _style(system, text):
    """Visible effects of a system prompt."""
    s = system.lower()
    if "one sentence" in s or "brief" in s or "short" in s:
        text = (_sentences(text) or [""])[0]
    if "pirate" in s:
        text = f"Arr! {text}"
    if "uppercase" in s or "capital letters" in s:
        text = text.upper()
    return text


# --- The client --------------------------------------------------------------------------------

def _validate(model, max_tokens, messages, extra):
    if model not in MODELS:
        raise NotFoundError(f"model: {model}")
    for name in ("temperature", "top_p", "top_k"):
        if name in extra:
            raise BadRequestError(f"{name} is not supported by this model")
    if max_tokens < 1:
        raise BadRequestError("max_tokens: must be at least 1")
    if not messages:
        raise BadRequestError("messages: at least one message is required")
    for message in messages:
        if message.get("role") not in ("user", "assistant"):
            raise BadRequestError("messages: role must be 'user' or 'assistant' - instructions go into the `system` parameter")
    if messages[0]["role"] != "user":
        raise BadRequestError("messages: the first message must have the role 'user'")
    if messages[-1]["role"] == "assistant":
        raise BadRequestError("messages: the conversation must end with a user message")
    # Every tool call needs its result right after it.
    for message, following in zip(messages, messages[1:]):
        if isinstance(message["content"], str) or message["role"] != "assistant":
            continue
        called = {_get(b, "id") for b in message["content"] if _get(b, "type") == "tool_use"}
        answered = set() if isinstance(following["content"], str) else {_get(b, "tool_use_id") for b in following["content"]}
        if called - answered:
            raise BadRequestError("messages: `tool_use` ids were found without `tool_result` blocks immediately after")


class Messages:
    def __init__(self):
        self._count = 0

    def count_tokens(self, *, model, messages, system="", tools=None, **extra):
        _validate(model, 1, messages, extra)
        return MessageTokensCount(self._input_tokens(system, messages, tools))

    @staticmethod
    def _input_tokens(system, messages, tools):
        text = system + json.dumps(tools or "")
        for message in messages:
            content = message["content"]
            text += content if isinstance(content, str) else " ".join(str(b) for b in content)
        return len(_tokens(text)) + 4 * len(messages)

    def create(self, *, model, max_tokens, messages, system="", tools=None, output_config=None, **extra):
        _validate(model, max_tokens, messages, extra)
        self._count += 1
        number = self._count
        content = [ThinkingBlock()]
        stop_reason = "end_turn"
        output = 0

        # The question of this turn, the tools already called for it and their results.
        start = max(i for i, m in enumerate(messages) if m["role"] == "user" and _text(m["content"]).strip())
        question = _text(messages[start]["content"])
        blocks = [b for m in messages[start + 1 :] if not isinstance(m["content"], str) for b in m["content"]]
        used = [_get(b, "name") for b in blocks if _get(b, "type") == "tool_use"]
        results = [b for b in blocks if _get(b, "type") == "tool_result"]

        calls = _next_tool_calls(tools, question, used) if tools else []
        if calls:
            stop_reason = "tool_use"
            for i, (name, arguments) in enumerate(calls):
                content.append(ToolUseBlock(f"toolu_{number:02}{i + 1:02}", name, arguments))
                output += len(_tokens(json.dumps(arguments))) + 10
        else:
            schema = ((output_config or {}).get("format") or {}).get("schema")
            if schema:
                text = json.dumps(_from_schema(schema, question))
            elif results:
                failed = [str(_get(r, "content")) for r in results if _get(r, "is_error")]
                fine = [str(_get(r, "content")) for r in results if not _get(r, "is_error")]
                text = " ".join(["Here is what I found: " + "; ".join(fine) + "."] * bool(fine) + ["A tool failed: " + "; ".join(failed) + "."] * bool(failed))
                text = _style(system, text)
            else:
                text = _style(system, _answer(system, messages))
            pieces = _tokens(text)
            if len(pieces) > max_tokens:
                pieces = pieces[:max_tokens]
                stop_reason = "max_tokens"
            output += len(pieces)
            content.append(TextBlock("".join(pieces)))

        return Message(f"msg_{number:04}", model, content, stop_reason, Usage(self._input_tokens(system, messages, tools), output))


@dataclass
class Anthropic:
    api_key: str | None = field(default=None, repr=False)
    max_retries: int = 2

    def __post_init__(self):
        self.messages = Messages()


Client = Anthropic
