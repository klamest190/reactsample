import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Functions.code'

/**
 * KAPITEL 13.4 - Funktionen
 * def, Argumente, Rückgabewerte, Lambdas und Typangaben.
 */
export function Functions() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          <Code>def</Code> legt eine Funktion an. Der Text direkt darunter ist der <strong>Docstring</strong>:
          Er erklärt, was sie tut, und Editoren zeigen ihn beim Tippen an:
        </P>
        <TryIt mode="python" id="python-funktionen-einstieg" {...examples['python-funktionen-einstieg']} />
      </Abschnitt>

      <Abschnitt titel="Argumente">
        <P>
          Parameter können Standardwerte haben. Beim Aufruf darfst du Argumente beim Namen nennen - dann ist
          die Reihenfolge egal, und der Aufruf erklärt sich selbst. KI-Bibliotheken nutzen das überall:
        </P>
        <TryIt mode="python" id="python-funktionen-argumente" {...examples['python-funktionen-argumente']} />
      </Abschnitt>

      <Abschnitt titel="Rückgabewerte">
        <P>
          Mehrere Werte gibt man durch Komma getrennt zurück. Eine Funktion ohne <Code>return</Code> liefert{' '}
          <Code>None</Code>:
        </P>
        <TryIt mode="python" id="python-funktionen-mehrere" {...examples['python-funktionen-mehrere']} />
      </Abschnitt>

      <Abschnitt titel="Beliebig viele Argumente">
        <P>
          In fremdem Code siehst du oft <Code>*args</Code> und <Code>**kwargs</Code>. Der eine Stern sammelt
          alle Werte ohne Namen in einem Tupel, zwei Sterne sammeln alle mit Namen in einem Dictionary. Beim{' '}
          <strong>Aufruf</strong> geht es andersherum:
        </P>
        <TryIt mode="python" id="python-funktionen-args" {...examples['python-funktionen-args']} />
        <P>
          <Code>funktion(**einstellungen)</Code> begegnet dir wieder, wenn ein Sprachmodell eine Funktion
          aufrufen möchte und die Argumente als Dictionary schickt (<Verweis id="python-agent" />
          ).
        </P>
      </Abschnitt>

      <Abschnitt titel="Die Falle mit dem Standardwert">
        <P>
          Standardwerte entstehen <strong>einmal</strong>, wenn <Code>def</Code> ausgeführt wird - nicht bei
          jedem Aufruf. Bei Zahlen und Text merkt man nichts davon, bei Listen schon:
        </P>
        <TryIt
          mode="python"
          id="python-funktionen-default-falle"
          {...examples['python-funktionen-default-falle']}
        />
        <Hinweis variante="warnung">
          Nimm nie eine Liste oder ein Dictionary als Standardwert. Das Muster lautet: <Code>items=None</Code>{' '}
          und in der Funktion <Code>if items is None: items = []</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Funktionen als Werte">
        <P>
          Funktionen lassen sich weitergeben wie jeder andere Wert. Für kurze Fälle gibt es{' '}
          <Code>lambda</Code> - eine Funktion ohne Namen, die aus genau einem Ausdruck besteht:
        </P>
        <TryIt mode="python" id="python-funktionen-lambda" {...examples['python-funktionen-lambda']} />
        <P>
          Am häufigsten triffst du <Code>key=</Code> bei <Code>sorted</Code>, <Code>max</Code> und{' '}
          <Code>min</Code>: „Vergleiche nicht die Elemente selbst, sondern das hier.“
        </P>
      </Abschnitt>

      <Abschnitt titel="Typangaben">
        <P>
          Hinter Parametern darf ein Typ stehen, hinter <Code>{'->'}</Code> der Typ des Ergebnisses. Das
          ähnelt TypeScript, hat aber einen wichtigen Unterschied:
        </P>
        <TryIt mode="python" id="python-funktionen-typen" {...examples['python-funktionen-typen']} />
        <P>
          Beim Ausführen prüft Python diese Angaben <strong>nicht</strong>. Sie helfen dem Editor, Lesern und
          Prüfprogrammen wie mypy oder Pyright. Manche Bibliotheken lesen sie auch aus - etwa um aus einer
          Funktion die Beschreibung eines KI-Werkzeugs zu machen.
        </P>
      </Abschnitt>

      <Abschnitt titel="Gültigkeit von Variablen">
        <P>
          Was in einer Funktion entsteht, gibt es nur dort. Lesen darf sie auch Variablen von außen, eine
          Zuweisung legt dagegen immer eine <strong>neue</strong> lokale Variable an:
        </P>
        <CodeBlock code={codeBloecke.scope} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-funktionen-uebung"
          {...examples['python-funktionen-uebung']}
          task={
            <p>
              Schreibe <Code>normalize</Code>: Die Funktion bringt Zahlen in einen festen Bereich. Genau das
              passiert später mit den Eingaben für Modelle.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Was gibt eine Funktion ohne <Code>return</Code> zurück?
              </>
            ),
            answers: ['0', 'None', 'Einen Fehler', 'Den letzten Ausdruck'],
            correct: 1,
            explanation: 'Es gibt kein stillschweigendes Ergebnis wie bei Pfeilfunktionen in JavaScript.',
          },
          {
            question: (
              <>
                Warum ist <Code>def add(x, items=[])</Code> gefährlich?
              </>
            ),
            answers: [
              'Listen sind als Argument verboten',
              'Alle Aufrufe teilen sich dieselbe Liste',
              'Die Liste ist schreibgeschützt',
              'Es ist langsam',
            ],
            correct: 1,
            explanation: (
              <>
                Der Standardwert wird einmal bei <Code>def</Code> erzeugt und behält Änderungen bis zum
                nächsten Aufruf.
              </>
            ),
          },
          {
            question: (
              <>
                <Code>def f(x: int)</Code> wird mit <Code>f("a")</Code> aufgerufen. Was passiert?
              </>
            ),
            answers: [
              'TypeError beim Aufruf',
              'Der Text wird umgewandelt',
              'Nichts Besonderes, die Funktion läuft los',
              'Das Programm startet nicht',
            ],
            correct: 2,
            explanation:
              'Typangaben sind Hinweise. Einen Fehler gibt es erst, wenn der Code mit dem Wert nichts anfangen kann.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>def name(parameter, option=standard):</Code> - Argumente beim Aufruf gern beim Namen nennen.
          </>,
          <>
            Mehrere Ergebnisse als Tupel zurückgeben und auspacken: <Code>low, high = min_max(…)</Code>.
          </>,
          <>
            Keine Listen oder Dictionaries als Standardwert, sondern <Code>None</Code>.
          </>,
          <>
            <Code>*</Code> und <Code>**</Code> sammeln Argumente ein - oder verteilen sie beim Aufruf.
          </>,
          'Typangaben helfen beim Lesen und Prüfen, wirken aber nicht beim Ausführen.',
        ]}
      />
    </>
  )
}
