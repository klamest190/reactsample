import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Classes.code'

/**
 * KAPITEL 13.7 - Klassen & Dataclasses
 * __init__, self, besondere Methoden, @dataclass und Vererbung.
 */
export function Classes() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Eine Klasse bündelt Daten und die Funktionen, die damit arbeiten. <Code>__init__</Code> richtet
          jedes neue Objekt ein:
        </P>
        <TryIt mode="python" id="python-klassen-einstieg" {...examples['python-klassen-einstieg']} />
        <P>
          Ein Objekt entsteht durch einen Aufruf der Klasse, ein <Code>new</Code> gibt es nicht.
        </P>
      </Abschnitt>

      <Abschnitt titel="Was self bedeutet">
        <P>
          <Code>self</Code> ist das Objekt, auf dem die Methode aufgerufen wurde - wie <Code>this</Code> in
          Java. In Python steht es ausdrücklich als erster Parameter da, beim Aufruf setzt Python es ein:
        </P>
        <TryIt mode="python" id="python-klassen-self" {...examples['python-klassen-self']} />
        <Hinweis variante="warnung">
          Fehlt <Code>self</Code> in der Definition, lautet die Meldung: „takes 0 positional arguments but 1
          was given“. Das eine übergebene Argument ist das Objekt selbst.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Besondere Methoden">
        <P>
          Methoden mit doppelten Unterstrichen klinken sich in die Sprache ein. Wer <Code>__len__</Code> hat,
          funktioniert mit <Code>len()</Code>, wer <Code>__getitem__</Code> hat, mit eckigen Klammern:
        </P>
        <TryIt mode="python" id="python-klassen-dunder" {...examples['python-klassen-dunder']} />
        <P>
          Das ist kein Spielzeug: Ein Datensatz in PyTorch ist genau so eine Klasse mit <Code>__len__</Code>{' '}
          und <Code>__getitem__</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="Dataclasses: Klassen für Daten">
        <P>
          Oft soll eine Klasse nur Werte zusammenhalten. <Code>@dataclass</Code> schreibt{' '}
          <Code>__init__</Code>, die Ausgabe und den Vergleich für dich - ähnlich wie <Code>record</Code> in
          Java:
        </P>
        <TryIt mode="python" id="python-klassen-dataclass" {...examples['python-klassen-dataclass']} />
        <P>
          Das <Code>@</Code> davor ist ein <strong>Decorator</strong>: eine Funktion, die eine Klasse oder
          Funktion entgegennimmt und erweitert zurückgibt. Wegen der Falle aus{' '}
          <Verweis id="python-funktionen" /> brauchen Listen hier <Code>field(default_factory=list)</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="Vererbung">
        <P>
          Eine Klasse kann auf einer anderen aufbauen. So teilen sich mehrere Modelle dieselbe Auswertung und
          unterscheiden sich nur in <Code>predict</Code>:
        </P>
        <TryIt mode="python" id="python-klassen-vererbung" {...examples['python-klassen-vererbung']} />
      </Abschnitt>

      <Abschnitt titel="Privat und berechnet">
        <P>
          Ein <Code>private</Code> gibt es nicht. Ein Unterstrich am Anfang (<Code>self._cache</Code>) sagt:
          „Bitte nicht von außen anfassen.“ Berechnete Werte lassen sich mit <Code>@property</Code> wie ein
          Attribut lesen:
        </P>
        <CodeBlock code={codeBloecke.property} title="Python" />
        <Hinweis variante="tipp">
          Nicht alles braucht eine Klasse. Solange Funktionen und Dictionaries reichen, bleib dabei. Eine
          Klasse lohnt sich, wenn mehrere Funktionen ständig denselben Zustand herumreichen.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-klassen-uebung"
          {...examples['python-klassen-uebung']}
          task={
            <p>
              Sprachmodelle rechnen nicht mit Wörtern, sondern mit Nummern. Baue einen kleinen{' '}
              <Code>Tokenizer</Code>, der zwischen beidem übersetzt.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Was ist <Code>self</Code>?
              </>
            ),
            answers: [
              'Die Klasse',
              'Das Objekt, auf dem die Methode aufgerufen wurde',
              'Ein Schlüsselwort für private Werte',
              'Das übergeordnete Objekt',
            ],
            correct: 1,
            explanation: 'Python übergibt es automatisch als erstes Argument.',
          },
          {
            question: (
              <>
                Was schreibt <Code>@dataclass</Code> für dich?
              </>
            ),
            answers: [
              'Nur Kommentare',
              <>
                <Code>__init__</Code>, <Code>__repr__</Code> und den Vergleich
              </>,
              'Eine Datenbanktabelle',
              'Tests',
            ],
            correct: 1,
            explanation: 'Aus den Feldern mit Typangabe entsteht der übliche Standardcode.',
          },
          {
            question: (
              <>
                Welche Methode sorgt dafür, dass <Code>len(data)</Code> funktioniert?
              </>
            ),
            answers: [
              <>
                <Code>length()</Code>
              </>,
              <>
                <Code>size</Code>
              </>,
              <>
                <Code>__len__</Code>
              </>,
              <>
                <Code>__count__</Code>
              </>,
            ],
            correct: 2,
            explanation: 'Eingebaute Funktionen rufen die passende Methode mit doppelten Unterstrichen auf.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>class Name:</Code> mit <Code>__init__(self, …)</Code>, Objekte entstehen ohne{' '}
            <Code>new</Code>.
          </>,
          <>
            <Code>self</Code> ist das Objekt und steht in jeder Methode als erster Parameter.
          </>,
          <>
            <Code>__repr__</Code>, <Code>__len__</Code> und <Code>__getitem__</Code> machen eigene Objekte zu
            vollwertigen Python-Werten.
          </>,
          <>
            <Code>@dataclass</Code> für Klassen, die vor allem Daten halten.
          </>,
        ]}
      />
    </>
  )
}
