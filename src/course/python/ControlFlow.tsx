import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './ControlFlow.code'

/**
 * KAPITEL 13.3 - Bedingungen & Schleifen
 * if/elif/else, for mit range, enumerate und zip, while und match.
 */
export function ControlFlow() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Eine <Code>for</Code>-Schleife nimmt sich einen Wert nach dem anderen, <Code>if</Code>,{' '}
          <Code>elif</Code> und <Code>else</Code> entscheiden, was damit geschieht:
        </P>
        <TryIt
          mode="python"
          id="python-kontrollfluss-einstieg"
          {...examples['python-kontrollfluss-einstieg']}
        />
        <P>
          Um die Bedingung gehören keine Klammern. <Code>elif</Code> ist die Kurzform von „else if“.
        </P>
      </Abschnitt>

      <Abschnitt titel="Bedingungen formulieren">
        <P>
          Verknüpft wird mit Wörtern: <Code>and</Code>, <Code>or</Code>, <Code>not</Code>. Vergleiche lassen
          sich verketten wie in der Mathematik. Und jeder Wert zählt in einer Bedingung als wahr oder falsch:
        </P>
        <TryIt
          mode="python"
          id="python-kontrollfluss-bedingungen"
          {...examples['python-kontrollfluss-bedingungen']}
        />
        <Hinweis variante="warnung">
          Anders als in JavaScript gelten auch leere Listen und leere Dictionaries als falsch. Deshalb
          schreibt man <Code>if items:</Code> statt <Code>{'if len(items) > 0:'}</Code>.
        </Hinweis>
        <P>
          Ob zwei Werte <strong>gleich</strong> sind, prüft <Code>==</Code> - es vergleicht den Inhalt, auch
          bei Listen. <Code>is</Code> fragt, ob es <strong>dasselbe Objekt</strong> ist. Man braucht es fast
          nur für <Code>x is None</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="Mit for über Werte laufen">
        <P>
          Python zählt nicht mit einem Index, sondern geht die Werte direkt durch. Brauchst du doch eine Zahl,
          helfen <Code>range</Code> und <Code>enumerate</Code>. Zwei Listen nebeneinander verbindet{' '}
          <Code>zip</Code>:
        </P>
        <TryIt mode="python" id="python-kontrollfluss-for" {...examples['python-kontrollfluss-for']} />
        <CodeBlock code={codeBloecke.schleifen} title="Python" />
      </Abschnitt>

      <Abschnitt titel="while, break und continue">
        <P>
          <Code>while</Code> wiederholt, solange eine Bedingung gilt - gut, wenn vorher niemand weiß, wie
          viele Runden es werden:
        </P>
        <TryIt mode="python" id="python-kontrollfluss-while" {...examples['python-kontrollfluss-while']} />
        <P>
          Vergisst du, die Bedingung zu verändern, läuft die Schleife endlos. Im Kurs wird das Programm nach
          einigen Sekunden gestoppt, im Terminal hilft Strg+C.
        </P>
      </Abschnitt>

      <Abschnitt titel="match: nach Mustern unterscheiden">
        <P>
          <Code>match</Code> erinnert an <Code>switch</Code>, kann aber mehr: Es vergleicht den Aufbau eines
          Werts und packt die Teile gleich aus. <Code>_</Code> passt auf alles:
        </P>
        <TryIt mode="python" id="python-kontrollfluss-match" {...examples['python-kontrollfluss-match']} />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-kontrollfluss-uebung"
          {...examples['python-kontrollfluss-uebung']}
          task={
            <p>
              Beim Training von Modellen hört man auf, sobald es nicht mehr besser wird. Dieses „Early
              Stopping“ baust du hier nach.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Welche Zahlen liefert <Code>range(1, 4)</Code>?
              </>
            ),
            answers: ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3', '2, 3, 4'],
            correct: 0,
            explanation: 'Wie beim Slicing gilt: Anfang mit, Ende ohne.',
          },
          {
            question: (
              <>
                Welche Bedingung ist falsch (<Code>False</Code>)?
              </>
            ),
            answers: ['if [0]:', 'if "0":', 'if []:', 'if -1:'],
            correct: 2,
            explanation: (
              <>
                Eine leere Liste ist falsch. <Code>[0]</Code> hat ein Element, <Code>"0"</Code> ein Zeichen,
                und nur die Zahl 0 selbst zählt als falsch.
              </>
            ),
          },
          {
            question: 'Du brauchst in der Schleife Position und Wert. Was passt am besten?',
            answers: ['zip', 'enumerate', 'while mit Zähler', 'range(len(...))'],
            correct: 1,
            explanation: (
              <>
                <Code>for i, wert in enumerate(liste)</Code> liefert beides, ohne Zugriff über den Index.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>if</Code>, <Code>elif</Code>, <Code>else</Code> ohne Klammern, verknüpft mit{' '}
            <Code>and</Code>, <Code>or</Code>, <Code>not</Code>.
          </>,
          <>
            Leere Werte, <Code>0</Code> und <Code>None</Code> zählen als falsch - auch leere Listen.
          </>,
          <>
            <Code>for</Code> geht über Werte, <Code>enumerate</Code> liefert die Position dazu,{' '}
            <Code>zip</Code> verbindet Listen.
          </>,
          <>
            <Code>break</Code> beendet die Schleife, <Code>continue</Code> springt zur nächsten Runde.
          </>,
        ]}
      />
    </>
  )
}
