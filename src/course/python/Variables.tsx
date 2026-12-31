import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Variables.code'

/**
 * KAPITEL 13.2 - Variablen, Zahlen & Text
 * Datentypen, Rechnen, f-Strings, Slicing und Umwandlungen.
 */
export function Variables() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Eine Variable entsteht, sobald du ihr etwas zuweist - ohne <Code>let</Code> oder <Code>const</Code>{' '}
          und ohne Typangabe. Den Typ hat der <strong>Wert</strong>, nicht der Name:
        </P>
        <TryIt mode="python" id="python-variablen-einstieg" {...examples['python-variablen-einstieg']} />
        <P>
          <Code>None</Code> ist Pythons <Code>null</Code>. Ein zweites „nichts“ wie <Code>undefined</Code>{' '}
          gibt es nicht: Wer einen unbekannten Namen benutzt, bekommt einen Fehler.
        </P>
      </Abschnitt>

      <Abschnitt titel="Rechnen">
        <P>
          Python unterscheidet ganze Zahlen (<Code>int</Code>) und Dezimalzahlen (<Code>float</Code>). Ganze
          Zahlen dürfen beliebig groß werden:
        </P>
        <TryIt mode="python" id="python-variablen-zahlen" {...examples['python-variablen-zahlen']} />
        <Hinweis variante="info">
          <Code>//</Code> rundet immer nach <strong>unten</strong>, auch bei negativen Zahlen:{' '}
          <Code>-7 // 2</Code> ist <Code>-4</Code>. Ein <Code>n++</Code> gibt es nicht, dafür{' '}
          <Code>n += 1</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Text mit f-Strings">
        <P>
          Ein <Code>f</Code> vor den Anführungszeichen macht aus einem Text eine Vorlage. In{' '}
          <Code>{'{ }'}</Code> steht ein beliebiger Ausdruck, nach dem Doppelpunkt das Format. Beim Trainieren
          von Modellen sind <Code>.3f</Code> und <Code>.1%</Code> ständige Begleiter:
        </P>
        <TryIt mode="python" id="python-variablen-fstrings" {...examples['python-variablen-fstrings']} />
        <P>
          Einfache und doppelte Anführungszeichen bedeuten dasselbe. Drei davon (<Code>"""</Code>) erlauben
          Text über mehrere Zeilen - praktisch für lange Anweisungen an ein Sprachmodell.
        </P>
      </Abschnitt>

      <Abschnitt titel="Slicing: Ausschnitte nehmen">
        <P>
          Mit eckigen Klammern greifst du auf einzelne Zeichen oder ganze Ausschnitte zu. Der Anfang zählt
          mit, das Ende <strong>nicht</strong>. Negative Zahlen zählen von hinten:
        </P>
        <TryIt mode="python" id="python-variablen-slicing" {...examples['python-variablen-slicing']} />
        <P>
          Merke dir diese Schreibweise gut. Sie funktioniert genauso für Listen (
          <Verweis id="python-listen" />) und für Tabellen voller Zahlen (<Verweis id="python-numpy" />
          ).
        </P>
      </Abschnitt>

      <Abschnitt titel="Text aufräumen und zerlegen">
        <P>
          Rohe Daten sind fast immer Text mit Schönheitsfehlern. Diese Methoden brauchst du täglich. Alle
          liefern einen <strong>neuen</strong> Text, das Original bleibt unverändert:
        </P>
        <TryIt mode="python" id="python-variablen-methoden" {...examples['python-variablen-methoden']} />
      </Abschnitt>

      <Abschnitt titel="Umwandeln zwischen Typen">
        <P>
          JavaScript macht aus <Code>"36" + 1</Code> ohne Nachfrage <Code>"361"</Code>. Python weigert sich -
          und das ist gut so, denn der Fehler fällt sofort auf:
        </P>
        <TryIt mode="python" id="python-variablen-typfehler" {...examples['python-variablen-typfehler']} />
        <CodeBlock code={codeBloecke.umwandeln} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-variablen-uebung"
          {...examples['python-variablen-uebung']}
          task={
            <p>
              Zerlege die Zeile aus einer Preisliste und baue daraus <Code>name</Code>, <Code>total</Code> und
              eine schön formatierte <Code>summary</Code>.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Was ergibt <Code>7 // 2</Code>?
              </>
            ),
            answers: ['3.5', '3', '4', '1'],
            correct: 1,
            explanation: (
              <>
                <Code>//</Code> teilt und rundet nach unten. Für den Rest gibt es <Code>%</Code>, für das
                genaue Ergebnis <Code>/</Code>.
              </>
            ),
          },
          {
            question: (
              <>
                Was liefert <Code>"Python"[1:3]</Code>?
              </>
            ),
            answers: ['Pyt', 'yth', 'yt', 'Py'],
            correct: 2,
            explanation: 'Gezählt wird ab 0, und das Ende ist nicht dabei: die Zeichen 1 und 2.',
          },
          {
            question: 'Eine Zahl kommt als Text aus einer Datei. Was ist zu tun?',
            answers: [
              'Nichts, Python rechnet trotzdem',
              'Mit int() oder float() umwandeln',
              'Den Text mit + 0 verketten',
              'type() aufrufen',
            ],
            correct: 1,
            explanation: (
              <>
                Python wandelt nicht von selbst um. <Code>type()</Code> zeigt den Typ nur an.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            Der Typ gehört zum Wert: <Code>int</Code>, <Code>float</Code>, <Code>str</Code>, <Code>bool</Code>
            , <Code>None</Code>. <Code>type(x)</Code> verrät ihn.
          </>,
          <>
            <Code>/</Code> teilt genau, <Code>//</Code> rundet ab, <Code>%</Code> liefert den Rest,{' '}
            <Code>**</Code> potenziert.
          </>,
          <>
            f-Strings setzen Werte in Text ein und formatieren sie: <Code>{'f"{score:.1%}"'}</Code>.
          </>,
          <>
            Slicing <Code>[start:ende]</Code>: Anfang mit, Ende ohne, negative Zahlen von hinten.
          </>,
        ]}
      />
    </>
  )
}
