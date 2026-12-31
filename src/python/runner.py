"""Runs the learner's program inside Pyodide - part 13 of the course.

engine.ts loads this file once and calls run() and check() with JSON. Every run gets a fresh
__main__ module and an empty working directory, so nothing leaks from one editor into the next.
"""

import ast
import builtins
import importlib
import io
import json
import linecache
import math
import os
import shutil
import sys
import traceback
import types

WORKSPACE = "/home/pyodide/course"
FILE = "main.py"
MAX_LINES = 1000

TEXTS = {
    "de": {
        "expected": "erwartet",
        "received": "erhalten",
        "condition": "Bedingung ist nicht erfüllt",
        "crashed": "Das Programm bricht vorher ab: ",
        "input": "input() geht hier nicht: Im Browser gibt es kein Terminal. Setze den Wert direkt im Code.",
        "truncated": f"… Ausgabe nach {MAX_LINES} Zeilen abgeschnitten",
    },
    "en": {
        "expected": "expected",
        "received": "received",
        "condition": "Condition is not met",
        "crashed": "The program stops before that: ",
        "input": "input() does not work here: there is no terminal in the browser. Set the value in the code.",
        "truncated": f"… output cut off after {MAX_LINES} lines",
    },
}


class Log:
    """Collects stdout and stderr in the order they were written, as separate lines."""

    def __init__(self):
        self.lines = []
        self.open = False  # the last line has no line break yet
        self.truncated = False

    def write(self, kind, text):
        for piece in text.splitlines(keepends=True):
            ends = piece.endswith("\n")
            piece = piece.rstrip("\n")
            if self.open and self.lines and self.lines[-1]["type"] == kind:
                self.lines[-1]["text"] += piece
            elif len(self.lines) >= MAX_LINES:
                self.truncated = True
            else:
                self.lines.append({"type": kind, "text": piece})
            self.open = not ends


class Stream(io.TextIOBase):
    def __init__(self, log, kind):
        self.log = log
        self.kind = kind
        self.text = []

    def writable(self):
        return True

    def write(self, text):
        if not self.log.truncated:
            self.log.write(self.kind, text)
            self.text.append(text)
        return len(text)


def _empty_workspace():
    os.chdir("/")  # the current directory cannot be deleted
    if os.path.exists(WORKSPACE):
        shutil.rmtree(WORKSPACE)
    os.makedirs(WORKSPACE)
    os.chdir(WORKSPACE)
    if WORKSPACE not in sys.path:
        sys.path.insert(0, WORKSPACE)
    # Modules the last program wrote itself and imported.
    for name, module in list(sys.modules.items()):
        if str(getattr(module, "__file__", None) or "").startswith(WORKSPACE):
            del sys.modules[name]
    importlib.invalidate_caches()


def _own_frames(error):
    """Drops the frames of this file - the traceback starts in main.py, like in a terminal."""
    tb = error.__traceback__
    while tb and tb.tb_frame.f_code.co_filename != FILE:
        tb = tb.tb_next
    return error.with_traceback(tb)


def _describe(error):
    _own_frames(error)
    line = None
    if isinstance(error, SyntaxError) and error.filename == FILE:
        line = error.lineno
    else:
        for frame in traceback.extract_tb(error.__traceback__):
            if frame.filename == FILE:
                line = frame.lineno
    text = "".join(traceback.format_exception(error)).rstrip()
    return {"text": text, "line": line, "short": f"{type(error).__name__}: {error}"}


def _plain(value):
    """NumPy arrays and scalars as plain Python values - so tests can compare them with JSON."""
    if type(value).__module__ == "numpy":
        return value.tolist()
    return value


def _equal(value, expected):
    value = _plain(value)
    if isinstance(expected, bool) or isinstance(value, bool):
        return value is expected
    if isinstance(expected, (int, float)):
        return isinstance(value, (int, float)) and math.isclose(value, expected, rel_tol=1e-6, abs_tol=1e-9)
    if isinstance(expected, list):
        return isinstance(value, (list, tuple)) and len(value) == len(expected) and all(map(_equal, value, expected))
    if isinstance(expected, dict):
        return isinstance(value, dict) and value.keys() == expected.keys() and all(_equal(value[k], expected[k]) for k in expected)
    return value == expected


def _show(value):
    text = repr(_plain(value))
    return text if len(text) <= 200 else text[:199] + "…"


def _run_tests(tests, namespace, output, code, crash, t):
    results = []
    for test in tests:
        message = ""
        if crash:
            message = t["crashed"] + crash
        else:
            try:
                scope = {**namespace, "output": output, "source": code}
                value = eval(test["expression"], scope)
                if "expected" in test:
                    if not _equal(value, test["expected"]):
                        message = f"{t['expected']} {_show(test['expected'])}, {t['received']} {_show(value)}"
                elif _plain(value) is not True:
                    message = t["condition"]
            except Exception as error:
                message = f"{type(error).__name__}: {error}"
        results.append({"name": test["name"], "ok": not message, "message": message})
    return results


def run(request):
    request = json.loads(request)
    code = request["code"]
    tests = request.get("tests")
    t = TEXTS[request.get("language", "en")]

    _empty_workspace()
    # A real module: dataclasses and pickle look their classes up in sys.modules["__main__"].
    main = types.ModuleType("__main__")
    namespace = main.__dict__
    sys.modules["__main__"] = main
    # Tracebacks quote the source line - linecache is where they look for it.
    linecache.cache[FILE] = (len(code), None, [line + "\n" for line in code.split("\n")], FILE)

    def no_input(prompt=""):
        raise RuntimeError(t["input"])

    log = Log()
    stdout = Stream(log, "log")
    streams = (sys.stdout, sys.stderr, builtins.input)
    sys.stdout, sys.stderr, builtins.input = stdout, Stream(log, "error"), no_input
    error = None
    try:
        exec(compile(request.get("setup") or "", "setup.py", "exec"), namespace)
        exec(compile(code, FILE, "exec"), namespace)
    except SystemExit as stop:
        if stop.code not in (None, 0):
            log.write("error", f"{stop.code}\n")
    except BaseException as problem:
        error = _describe(problem)
    results = None
    try:
        if tests:
            sys.stdout = sys.stderr = io.StringIO()  # what a test prints is not the program's output
            results = _run_tests(tests, namespace, "".join(stdout.text), code, error and error["short"], t)
    finally:
        sys.stdout, sys.stderr, builtins.input = streams

    if log.truncated:
        log.lines.append({"type": "warn", "text": t["truncated"]})
    if error:
        log.lines.append({"type": "exception", "text": error["text"]})
    return json.dumps({"lines": log.lines, "results": results, "error": error})


def check(code):
    """Syntax errors only, without running anything - the red squiggles while typing."""
    try:
        ast.parse(code, FILE)
    except SyntaxError as error:
        line = error.lineno or 1
        column = max(0, (error.offset or 1) - 1)
        same_line = error.end_lineno == line and error.end_offset and error.end_offset - 1 > column
        length = error.end_offset - 1 - column if same_line else 1
        return json.dumps([{"line": line, "column": column, "length": length, "text": f"{type(error).__name__}: {error.msg}", "code": 0}])
    except ValueError as error:  # null bytes
        return json.dumps([{"line": 1, "column": 0, "length": 1, "text": str(error), "code": 0}])
    return "[]"
