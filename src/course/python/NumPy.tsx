import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { examples } from './NumPy.code'

/**
 * KAPITEL 13.9 - NumPy: Rechnen mit Arrays
 * Arrays, Shape und axis, Masken, Matrixmultiplikation und Broadcasting.
 */
export function NumPy() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Hier beginnt der Weg zur KI. Modelle bestehen aus Zahlen, sehr vielen Zahlen, und NumPy rechnet mit
          allen auf einmal:
        </P>
        <TryIt mode="python" id="python-numpy-einstieg" {...examples['python-numpy-einstieg']} />
        <P>
          Ein Array enthält nur Werte <strong>eines</strong> Typs. Dafür gilt jede Rechnung für jedes Element.
          Beim ersten Start lädt der Editor NumPy nach, das dauert einen Moment.
        </P>
      </Abschnitt>

      <Abschnitt titel="Shape und axis">
        <P>
          Eine Tabelle ist ein Array mit zwei Dimensionen: Zeilen und Spalten. <Code>shape</Code> verrät die
          Größe, der Zugriff läuft über <Code>[zeile, spalte]</Code>:
        </P>
        <TryIt mode="python" id="python-numpy-shape" {...examples['python-numpy-shape']} />
        <P>
          <Code>axis</Code> verwirrt am Anfang fast alle. Die Eselsbrücke:{' '}
          <strong>Die genannte Achse verschwindet.</strong> Bei Shape <Code>(3, 2)</Code> macht{' '}
          <Code>axis=0</Code> daraus <Code>(2,)</Code>, <Code>axis=1</Code> macht daraus <Code>(3,)</Code>.
        </P>
        <Hinweis variante="tipp">
          Die meisten Fehler in KI-Code sind falsche Shapes. Gib sie beim Suchen einfach aus:{' '}
          <Code>print(X.shape)</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Filtern mit Masken">
        <P>
          Ein Vergleich liefert ein Array aus <Code>True</Code> und <Code>False</Code>. Setzt du es in die
          Klammern, bleiben nur die passenden Werte übrig:
        </P>
        <TryIt mode="python" id="python-numpy-masken" {...examples['python-numpy-masken']} />
      </Abschnitt>

      <Abschnitt titel="Matrixmultiplikation: das Herz der KI">
        <P>
          Multipliziere zwei Zahlenreihen paarweise und addiere alles - das ist das{' '}
          <strong>Skalarprodukt</strong>. Damit bewertet man etwas: jedes Merkmal mal sein Gewicht.{' '}
          <Code>@</Code> macht das für viele Zeilen gleichzeitig:
        </P>
        <TryIt mode="python" id="python-numpy-matrix" {...examples['python-numpy-matrix']} />
        <P>
          Die Regel für die Größen: <Code>(n, k) @ (k, m)</Code> ergibt <Code>(n, m)</Code>. Die inneren
          Zahlen müssen gleich sein. Ein neuronales Netz ist im Kern nichts anderes als eine Kette solcher
          Multiplikationen - und Grafikkarten sind genau dafür gebaut.
        </P>
        <Hinweis variante="warnung">
          <Code>*</Code> ist <strong>nicht</strong> die Matrixmultiplikation. Es multipliziert Element für
          Element.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Broadcasting">
        <P>
          Passen zwei Shapes nicht genau zusammen, dehnt NumPy die kleinere gedanklich aus. So zieht man von
          jeder Zeile den Mittelwert ab, ohne Schleife:
        </P>
        <TryIt mode="python" id="python-numpy-broadcasting" {...examples['python-numpy-broadcasting']} />
        <P>
          Verglichen wird von hinten: Zwei Dimensionen passen, wenn sie gleich sind oder eine davon 1 ist.
        </P>
      </Abschnitt>

      <Abschnitt titel="Zufall, der sich wiederholen lässt">
        <P>
          Daten mischen, Gewichte auslosen: Ohne Zufall geht beim Lernen nichts. Mit einem festen{' '}
          <strong>Seed</strong> kommen trotzdem jedes Mal dieselben Zahlen heraus - nur so kannst du Versuche
          vergleichen:
        </P>
        <TryIt mode="python" id="python-numpy-zufall" {...examples['python-numpy-zufall']} />
      </Abschnitt>

      <Abschnitt titel="Warum nicht einfach eine Schleife?">
        <P>Weil NumPy die Schleife in schnellem, übersetztem Code ausführt:</P>
        <TryIt mode="python" id="python-numpy-tempo" {...examples['python-numpy-tempo']} />
        <P>Die Zeiten schwanken je nach Gerät, der Abstand bleibt groß.</P>
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-numpy-uebung"
          {...examples['python-numpy-uebung']}
          task={<p>Vergleiche vier Modelle anhand gewichteter Testergebnisse - ganz ohne Schleife.</p>}
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                <Code>X</Code> hat Shape <Code>(100, 3)</Code>. Welche Shape hat <Code>X.mean(axis=0)</Code>?
              </>
            ),
            answers: ['(100,)', '(3,)', '(100, 1)', '()'],
            correct: 1,
            explanation: 'Achse 0 (die Zeilen) verschwindet, übrig bleibt ein Mittelwert pro Spalte.',
          },
          {
            question: 'Welche Multiplikation ist möglich?',
            answers: ['(4, 3) @ (4, 3)', '(4, 3) @ (3, 2)', '(3, 4) @ (3, 4)', '(2, 5) @ (2,)'],
            correct: 1,
            explanation: 'Die inneren Zahlen müssen gleich sein: 3 und 3. Das Ergebnis hat Shape (4, 2).',
          },
          {
            question: (
              <>
                Was liefert <Code>{'np.array([1, 5, 9]) > 4'}</Code>?
              </>
            ),
            answers: ['True', '[5 9]', '[False True True]', 'Einen Fehler'],
            correct: 2,
            explanation: 'Eine Maske. Erst eingesetzt in eckige Klammern wählt sie Werte aus.',
          },
        ]}
      />

      <Merke
        punkte={[
          'Arrays rechnen elementweise, ohne Schleife und viel schneller.',
          <>
            <Code>shape</Code> immer im Blick behalten, die genannte <Code>axis</Code> verschwindet.
          </>,
          <>
            <Code>@</Code> ist das Skalarprodukt für ganze Tabellen: <Code>(n, k) @ (k, m)</Code> →{' '}
            <Code>(n, m)</Code>.
          </>,
          <>
            Masken filtern: <Code>{'X[X > 0]'}</Code>, verknüpft mit <Code>{'&'}</Code> und <Code>|</Code>.
          </>,
          'Ein fester Seed macht Versuche wiederholbar.',
        ]}
      />
    </>
  )
}
