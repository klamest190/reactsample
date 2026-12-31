import type { Entry } from './suggestions'

/**
 * Editor suggestions for part 13 (Python): keywords, built-in functions, the most used methods,
 * the NumPy functions of the course and a few snippets. Inserted code indents by four spaces.
 */

const k = (label: string, de: string, en: string, insert?: string): Entry => ({ label, insert, kind: 'keyword', info: { de, en } })
const f = (label: string, de: string, en: string, insert = `${label}($0)`): Entry => ({ label, insert, kind: 'function', info: { de, en } })
const m = (label: string, de: string, en: string, insert = `${label.slice(1)}($0)`): Entry => ({ label, insert, kind: 'method', info: { de, en } })
const s = (label: string, insert: string, de: string, en: string): Entry => ({ label, insert, kind: 'snippet', info: { de, en } })

export const PYTHON: Entry[] = [
  // --- Snippets and keywords -------------------------------------------------------
  s('def', 'def $0():\n    ', 'Funktion anlegen.', 'Define a function.'),
  s('class', 'class $0:\n    def __init__(self):\n        ', 'Klasse mit Konstruktor.', 'A class with a constructor.'),
  s('if', 'if $0:\n    ', 'Bedingung - der Doppelpunkt eröffnet den Block.', 'A condition - the colon opens the block.'),
  s('for', 'for item in $0:\n    ', 'Über Werte laufen.', 'Loop over values.'),
  s('while', 'while $0:\n    ', 'Wiederholen, solange die Bedingung gilt.', 'Repeat as long as the condition holds.'),
  s('try', 'try:\n    $0\nexcept ValueError as error:\n    print(error)', 'Einen erwarteten Fehler abfangen.', 'Catch an expected error.'),
  s('with open', 'with open("$0", encoding="utf-8") as file:\n    ', 'Datei öffnen und sicher schließen.', 'Open a file and close it safely.'),
  s('main', 'if __name__ == "__main__":\n    $0', 'Nur beim direkten Start, nicht beim Import.', 'Only when started directly, not when imported.'),
  k('elif', 'Weitere Bedingung nach if.', 'Another condition after if.', 'elif $0:'),
  k('else', 'Wenn nichts davor zutraf.', 'If nothing before applied.', 'else:\n    '),
  k('return', 'Ergebnis zurückgeben und Funktion beenden.', 'Return a result and leave the function.', 'return '),
  k('import', 'Ein Modul laden.', 'Load a module.', 'import '),
  k('from', 'Einzelne Namen aus einem Modul laden.', 'Load single names from a module.', 'from $0 import '),
  k('lambda', 'Kleine Funktion ohne Namen.', 'A small function without a name.', 'lambda x: $0'),
  k('and', 'Beide Bedingungen müssen gelten.', 'Both conditions must hold.'),
  k('or', 'Eine der Bedingungen reicht.', 'One of the conditions is enough.'),
  k('not', 'Verneint eine Bedingung.', 'Negates a condition.'),
  k('in', 'Ist der Wert enthalten? Bei Dictionaries: der Schlüssel.', 'Is the value included? For dictionaries: the key.'),
  k('break', 'Schleife beenden.', 'End the loop.'),
  k('continue', 'Zur nächsten Runde springen.', 'Jump to the next round.'),
  k('raise', 'Einen Fehler auslösen.', 'Raise an error.', 'raise ValueError("$0")'),
  k('yield', 'Einen Wert liefern und die Funktion anhalten.', 'Hand out a value and pause the function.', 'yield '),
  k('pass', 'Tut nichts - Platzhalter für einen leeren Block.', 'Does nothing - a placeholder for an empty block.'),
  k('True', 'Wahrheitswert wahr.', 'The truth value true.'),
  k('False', 'Wahrheitswert falsch.', 'The truth value false.'),
  k('None', '„Kein Wert“ - Pythons null.', '“No value” - Python’s null.'),
  k('self', 'Das Objekt, auf dem die Methode läuft.', 'The object the method runs on.'),
  // --- Built-in functions ------------------------------------------------------------
  f('print', 'Werte ausgeben.', 'Print values.'),
  f('len', 'Anzahl der Elemente oder Zeichen.', 'Number of elements or characters.'),
  f('range', 'Zahlenfolge: range(start, ende, schritt), Ende ohne.', 'A sequence of numbers: range(start, end, step), end excluded.'),
  f('enumerate', 'Position und Wert.', 'Position and value.'),
  f('zip', 'Mehrere Listen nebeneinander durchlaufen.', 'Loop over several lists side by side.'),
  f('sorted', 'Neue, sortierte Liste. Mit key= und reverse=.', 'A new, sorted list. With key= and reverse=.'),
  f('sum', 'Summe.', 'Sum.'),
  f('min', 'Kleinster Wert.', 'Smallest value.'),
  f('max', 'Größter Wert, auf Wunsch mit key=.', 'Largest value, optionally with key=.'),
  f('round', 'Runden: round(zahl, stellen).', 'Round: round(number, digits).'),
  f('abs', 'Betrag.', 'Absolute value.'),
  f('any', 'Ist mindestens ein Wert wahr?', 'Is at least one value true?'),
  f('all', 'Sind alle Werte wahr?', 'Are all values true?'),
  f('type', 'Typ eines Werts.', 'The type of a value.'),
  f('isinstance', 'Hat der Wert diesen Typ?', 'Does the value have this type?'),
  f('int', 'In eine ganze Zahl umwandeln.', 'Convert to a whole number.'),
  f('float', 'In eine Dezimalzahl umwandeln.', 'Convert to a decimal number.'),
  f('str', 'In Text umwandeln.', 'Convert to text.'),
  f('list', 'In eine Liste umwandeln.', 'Convert to a list.'),
  f('dict', 'Dictionary anlegen.', 'Create a dictionary.'),
  f('set', 'Menge ohne doppelte Werte.', 'A set without duplicates.'),
  f('Counter', 'Häufigkeiten zählen (from collections import Counter).', 'Count frequencies (from collections import Counter).'),
  f('defaultdict', 'Dictionary mit Startwert (from collections import defaultdict).', 'A dictionary with a start value (from collections import defaultdict).'),
  // --- Methods -------------------------------------------------------------------------
  m('.append', 'Liste: Element anhängen.', 'List: append an element.'),
  m('.pop', 'Letztes Element (oder das an einer Position) entfernen und zurückgeben.', 'Remove and return the last element (or the one at a position).'),
  m('.sort', 'Liste an Ort und Stelle sortieren - gibt None zurück!', 'Sort the list in place - returns None!'),
  m('.get', 'Dictionary: Wert oder Ersatzwert, ohne KeyError.', 'Dictionary: value or fallback, without a KeyError.'),
  m('.items', 'Dictionary: Schlüssel und Werte.', 'Dictionary: keys and values.', 'items()'),
  m('.keys', 'Dictionary: alle Schlüssel.', 'Dictionary: all keys.', 'keys()'),
  m('.values', 'Dictionary: alle Werte.', 'Dictionary: all values.', 'values()'),
  m('.split', 'Text in eine Liste zerlegen.', 'Split text into a list.'),
  m('.join', 'Liste zu Text verbinden: ", ".join(liste)', 'Join a list into text: ", ".join(items)'),
  m('.strip', 'Leerraum an beiden Enden entfernen.', 'Remove whitespace at both ends.', 'strip()'),
  m('.replace', 'Text ersetzen.', 'Replace text.'),
  m('.lower', 'In Kleinbuchstaben.', 'To lower case.', 'lower()'),
  m('.upper', 'In Großbuchstaben.', 'To upper case.', 'upper()'),
  m('.startswith', 'Beginnt der Text damit?', 'Does the text start with it?'),
  m('.endswith', 'Endet der Text damit?', 'Does the text end with it?'),
  // --- NumPy -----------------------------------------------------------------------------
  k('import numpy as np', 'NumPy unter dem üblichen Kurznamen.', 'NumPy under its usual short name.'),
  m('.array', 'NumPy: Array aus einer Liste.', 'NumPy: an array from a list.', 'array([$0])'),
  m('.shape', 'Array: Größe jeder Dimension.', 'Array: the size of every dimension.', 'shape'),
  m('.reshape', 'Array: andere Form, gleiche Werte.', 'Array: another shape, same values.'),
  m('.mean', 'Mittelwert, mit axis= pro Zeile oder Spalte.', 'Mean, with axis= per row or column.'),
  m('.std', 'Standardabweichung.', 'Standard deviation.'),
  m('.sum', 'Summe, mit axis= pro Zeile oder Spalte.', 'Sum, with axis= per row or column.'),
  m('.argmax', 'Position des größten Werts.', 'Position of the largest value.'),
  m('.exp', 'NumPy: e hoch jedes Element.', 'NumPy: e to the power of every element.'),
  m('.where', 'NumPy: Wert je nach Bedingung.', 'NumPy: a value depending on a condition.'),
  m('.zeros', 'NumPy: Array voller Nullen.', 'NumPy: an array full of zeros.'),
]

/** Words that are never offered as a variable of the program. */
export const PYTHON_WORDS =
  'def class if elif else for while in not and or is return import from as with try except finally raise lambda yield pass break continue None True False global nonlocal assert del async await'.split(' ')
