import { Abschnitt, Code, Hinweis, Liste, Merke, P, Tabelle } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './NeuralNet.code'

/**
 * KAPITEL 13.12 - Neuronale Netze
 * Neuron, Aktivierung, Backpropagation, Softmax und ein selbst trainiertes Netz.
 */
export function NeuralNet() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Ein künstliches <strong>Neuron</strong> ist erstaunlich schlicht: Es multipliziert jede Eingabe mit
          einem <strong>Gewicht</strong>, addiert alles und einen Startwert (<strong>Bias</strong>) und drückt
          das Ergebnis durch eine Funktion:
        </P>
        <TryIt mode="python" id="python-netz-neuron" {...examples['python-netz-neuron']} />
        <P>
          Die gewichtete Summe kennst du als Skalarprodukt aus <Verweis id="python-numpy" />. Hier haben wir
          die Gewichte selbst gewählt. Ein Netz <strong>lernt</strong> sie.
        </P>
      </Abschnitt>

      <Abschnitt titel="Schichten und Aktivierung">
        <P>
          Viele Neuronen nebeneinander bilden eine <strong>Schicht</strong>, viele Schichten hintereinander
          ein tiefes Netz - daher „Deep Learning“. Zwischen den Schichten muss etwas passieren, das keine
          Gerade ist:
        </P>
        <TryIt mode="python" id="python-netz-aktivierung" {...examples['python-netz-aktivierung']} />
        <P>
          Ohne <strong>Aktivierungsfunktion</strong> fallen beliebig viele Schichten zu einer einzigen
          zusammen. Erst der Knick macht das Netz fähig, krumme Zusammenhänge zu lernen.
        </P>
        <Tabelle
          kopf={['Funktion', 'Ergebnis', 'Typischer Einsatz']}
          zeilen={[
            ['ReLU', 'negatives wird 0', 'innere Schichten'],
            ['tanh', 'zwischen -1 und 1', 'kleine innere Schichten'],
            ['Sigmoid', 'zwischen 0 und 1', 'Ausgabe: ja oder nein'],
            ['Softmax', 'Anteile, Summe 1', 'Ausgabe: eine von vielen Klassen'],
          ]}
        />
      </Abschnitt>

      <Abschnitt titel="Ein Netz lernt XOR">
        <P>
          XOR ist 1, wenn genau eine der beiden Eingaben 1 ist. Ein einzelnes Neuron schafft das nicht, denn
          keine Gerade trennt die Fälle. Mit acht Neuronen in der Mitte klappt es:
        </P>
        <TryIt mode="python" id="python-netz-xor" {...examples['python-netz-xor']} />
        <Liste>
          <li>
            <strong>Vorwärts</strong>: aus den Eingaben eine Vorhersage berechnen.
          </li>
          <li>
            <strong>Rückwärts</strong> (Backpropagation): vom Fehler am Ende zurückrechnen, wie viel jedes
            Gewicht dazu beiträgt.
          </li>
          <li>
            <strong>Schritt</strong>: jedes Gewicht ein wenig in die bessere Richtung schieben - der
            Gradientenabstieg aus <Verweis id="python-ml" />.
          </li>
        </Liste>
        <P>
          Ein Durchgang durch alle Daten heißt <strong>Epoche</strong>. Ändere die <Code>8</Code> an allen
          Stellen in <Code>1</Code> und sieh zu, wie das Netz scheitert.
        </P>
        <Hinweis variante="info">
          Die Formeln für den Rückweg musst du nicht auswendig können. Bibliotheken wie PyTorch leiten sie
          selbst her. Wichtig ist die Idee: Der Fehler fließt rückwärts durch dieselben Gewichte.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Softmax: aus Punkten werden Wahrscheinlichkeiten">
        <P>
          Bei mehreren Klassen liefert die letzte Schicht eine Punktzahl pro Klasse. <strong>Softmax</strong>{' '}
          macht daraus Anteile, die zusammen 1 ergeben:
        </P>
        <TryIt mode="python" id="python-netz-softmax" {...examples['python-netz-softmax']} />
        <P>
          Der Verlust misst die Überraschung (<strong>Cross-Entropy</strong>): War das Modell sicher und lag
          falsch, wird er groß. Genau so wählt auch ein Sprachmodell sein nächstes Wort - nur mit sehr vielen
          Klassen.
        </P>
      </Abschnitt>

      <Abschnitt titel="Alles zusammen">
        <P>
          Drei Punktwolken, ein Netz mit 16 inneren Neuronen, getrennte Testdaten. Das ist im Kleinen der
          komplette Ablauf:
        </P>
        <TryIt mode="python" id="python-netz-klassen" {...examples['python-netz-klassen']} />
        <P>
          99 <strong>Parameter</strong> hat dieses Netz. Große Sprachmodelle haben viele Milliarden, der
          Ablauf bleibt derselbe.
        </P>
      </Abschnitt>

      <Abschnitt titel="Im Alltag: PyTorch">
        <P>
          Mit <strong>PyTorch</strong> beschreibst du nur noch die Schichten. Den Rückweg berechnet es
          automatisch, auf Wunsch auf der Grafikkarte. Das XOR-Netz von oben:
        </P>
        <CodeBlock code={codeBloecke.pytorch} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-netz-uebung"
          {...examples['python-netz-uebung']}
          task={
            <p>
              Baue die Bausteine für den Vorwärtsweg selbst: <Code>relu</Code>, <Code>softmax</Code> und{' '}
              <Code>predict</Code>.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Wozu braucht ein Netz Aktivierungsfunktionen?',
            answers: [
              'Um Speicher zu sparen',
              'Sonst sind mehrere Schichten nicht mehr als eine einzige',
              'Um Zufall zu erzeugen',
              'Um die Daten zu mischen',
            ],
            correct: 1,
            explanation: 'Lineare Schritte hintereinander ergeben wieder einen linearen Schritt.',
          },
          {
            question: 'Was macht Backpropagation?',
            answers: [
              'Es spielt die Daten rückwärts ab',
              'Es berechnet für jedes Gewicht den Anteil am Fehler',
              'Es löscht schlechte Neuronen',
              'Es setzt das Training zurück',
            ],
            correct: 1,
            explanation: 'Diese Gradienten sagen dem nächsten Schritt, in welche Richtung er gehen soll.',
          },
          {
            question: (
              <>
                Die Ausgabe von Softmax ist <Code>[0.7, 0.2, 0.1]</Code>. Was heißt das?
              </>
            ),
            answers: [
              'Klasse 0 ist am wahrscheinlichsten',
              'Das Modell liegt zu 70 % richtig',
              'Es gibt drei Neuronen',
              'Der Verlust ist 0.7',
            ],
            correct: 0,
            explanation:
              'Es sind Anteile für diese eine Eingabe. Wie oft das Modell recht hat, zeigen erst die Testdaten.',
          },
        ]}
      />

      <Merke
        punkte={[
          'Ein Neuron: Eingaben mal Gewichte plus Bias, dann eine Aktivierung.',
          'Vorwärts rechnen, Fehler messen, rückwärts verteilen, Gewichte anpassen - und von vorn.',
          'Softmax macht aus Punktzahlen Wahrscheinlichkeiten.',
          'PyTorch nimmt dir die Ableitungen ab, nicht das Verständnis für Daten und Bewertung.',
        ]}
      />
    </>
  )
}
