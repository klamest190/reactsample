import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Lists.code'

/**
 * KAPITEL 13.5 - Listen, Tupel & Comprehensions
 * Sammeln, sortieren, auspacken und in einer Zeile umformen.
 */
export function Lists() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Eine Liste ist das Gegenstück zum JavaScript-Array: geordnet, veränderbar, beliebig lang. Mit dabei
          ist gleich das Lieblingswerkzeug aller Python-Leute, die <strong>Comprehension</strong>:
        </P>
        <TryIt mode="python" id="python-listen-einstieg" {...examples['python-listen-einstieg']} />
      </Abschnitt>

      <Abschnitt titel="Listen verändern">
        <P>
          Achte auf den Unterschied zwischen Funktionen, die etwas <strong>Neues liefern</strong>, und
          Methoden, die die Liste <strong>selbst ändern</strong>. Letztere geben <Code>None</Code> zurück:
        </P>
        <TryIt mode="python" id="python-listen-aendern" {...examples['python-listen-aendern']} />
        <Hinweis variante="warnung">
          Ein Klassiker: <Code>numbers = numbers.sort()</Code> - danach ist <Code>numbers</Code> gleich{' '}
          <Code>None</Code>. Richtig ist <Code>numbers.sort()</Code> allein oder{' '}
          <Code>numbers = sorted(numbers)</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Tupel und Auspacken">
        <P>
          Ein Tupel steht in runden Klammern und lässt sich nicht mehr ändern. Man nimmt es für Dinge, die
          zusammengehören: Koordinaten, ein Text mit seinem Label, mehrere Rückgabewerte.
        </P>
        <TryIt mode="python" id="python-listen-tupel" {...examples['python-listen-tupel']} />
      </Abschnitt>

      <Abschnitt titel="Comprehensions">
        <P>
          Eine Comprehension baut aus einer Liste eine neue. Sie ersetzt <Code>map</Code> und{' '}
          <Code>filter</Code> in einem Zug und liest sich fast wie ein Satz:
        </P>
        <CodeBlock code={codeBloecke.aufbau} title="Python" />
        <TryIt mode="python" id="python-listen-comprehension" {...examples['python-listen-comprehension']} />
        <P>
          Ein <Code>if</Code> <strong>hinten</strong> filtert. Ein <Code>if … else</Code>{' '}
          <strong>vorn</strong> entscheidet, welcher Wert hineinkommt. Wird die Zeile unübersichtlich, ist
          eine normale Schleife die bessere Wahl.
        </P>
      </Abschnitt>

      <Abschnitt titel="Generatoren: ein Wert nach dem anderen">
        <P>
          Für eine Summe muss niemand erst eine Liste bauen. Ohne eckige Klammern entsteht ein{' '}
          <strong>Generator</strong>, der seine Werte erst auf Anfrage liefert. Mit <Code>yield</Code>{' '}
          schreibst du eigene:
        </P>
        <TryIt mode="python" id="python-listen-generator" {...examples['python-listen-generator']} />
        <P>
          So wird beim Training auch ein riesiger Datensatz verarbeitet: häppchenweise, in{' '}
          <strong>Batches</strong>, ohne alles auf einmal in den Speicher zu laden.
        </P>
      </Abschnitt>

      <Abschnitt titel="Kopie oder derselbe Gegenstand?">
        <P>
          Eine Zuweisung kopiert nichts. Sie gibt derselben Liste nur einen zweiten Namen - genau wie in
          JavaScript (<Verweis id="js-referenzen" />
          ):
        </P>
        <TryIt mode="python" id="python-listen-kopie" {...examples['python-listen-kopie']} />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-listen-uebung"
          {...examples['python-listen-uebung']}
          task={
            <p>
              Bereite Kundenbewertungen für ein Modell auf: Texte und Labels getrennt, in derselben
              Reihenfolge.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Was steht danach in <Code>x</Code>: <Code>x = [3, 1, 2].sort()</Code>?
              </>
            ),
            answers: ['[1, 2, 3]', '[3, 1, 2]', 'None', 'Ein Fehler'],
            correct: 2,
            explanation: (
              <>
                <Code>.sort()</Code> sortiert an Ort und Stelle und gibt nichts zurück. Eine neue Liste
                liefert <Code>sorted()</Code>.
              </>
            ),
          },
          {
            question: 'Welche Comprehension behält nur die positiven Zahlen?',
            answers: [
              '[n > 0 for n in numbers]',
              '[n for n in numbers if n > 0]',
              '[if n > 0 n for n in numbers]',
              '[n if n > 0 for n in numbers]',
            ],
            correct: 1,
            explanation: (
              <>
                Der Filter steht am Ende. Die erste Variante liefert <Code>True</Code> und <Code>False</Code>,
                die beiden letzten sind ungültig.
              </>
            ),
          },
          {
            question: (
              <>
                <Code>b = a</Code>, dann <Code>b.append(4)</Code>. Was ist mit <Code>a</Code>?
              </>
            ),
            answers: ['Unverändert', 'a enthält jetzt auch die 4', 'a ist leer', 'Das ergibt einen Fehler'],
            correct: 1,
            explanation: (
              <>
                Beide Namen zeigen auf dieselbe Liste. Eine Kopie macht <Code>a.copy()</Code>.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            Listen <Code>[…]</Code> sind veränderbar, Tupel <Code>(…)</Code> nicht.
          </>,
          <>
            <Code>sorted(x)</Code> liefert eine neue Liste, <Code>x.sort()</Code> ändert <Code>x</Code> und
            gibt <Code>None</Code> zurück.
          </>,
          <>
            <Code>[ausdruck for x in liste if bedingung]</Code> ersetzt map und filter.
          </>,
          <>
            Auspacken geht überall: <Code>x, y = punkt</Code>, <Code>for text, label in daten</Code>.
          </>,
          'Eine Zuweisung ist keine Kopie.',
        ]}
      />
    </>
  )
}
