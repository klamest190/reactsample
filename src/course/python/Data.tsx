import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Data.code'

/**
 * KAPITEL 13.10 - Daten vorbereiten
 * Features und Labels, aufräumen, kodieren, skalieren und aufteilen.
 */
export function Data() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Ein Modell versteht weder „Berlin“ noch „3 Zimmer“, sondern nur Zahlen in einer Tabelle. Die
          Eingaben heißen <strong>Features</strong> und stehen in <Code>X</Code>, die gesuchte Antwort heißt{' '}
          <strong>Label</strong> und steht in <Code>y</Code>:
        </P>
        <TryIt mode="python" id="python-daten-einstieg" {...examples['python-daten-einstieg']} />
        <P>
          Eine Zeile ist ein Beispiel, eine Spalte ein Merkmal. Diese Benennung mit großem <Code>X</Code> und
          kleinem <Code>y</Code> findest du in jeder Bibliothek wieder.
        </P>
      </Abschnitt>

      <Abschnitt titel="Aufräumen">
        <P>
          Echte Daten sind unvollständig, doppelt und falsch geschrieben. Was hier schiefgeht, rettet später
          kein Modell mehr:
        </P>
        <TryIt mode="python" id="python-daten-aufraeumen" {...examples['python-daten-aufraeumen']} />
        <P>
          Warum der Median und nicht der Mittelwert? Ein einziger Ausreißer verschiebt den Mittelwert stark,
          den Median kaum.
        </P>
        <Hinweis variante="warnung">
          Ein Datensatz spiegelt wider, wie er entstanden ist. Fehlen darin ganze Gruppen, macht das Modell
          für sie schlechtere Vorhersagen. Frag immer: Woher kommen die Daten, und wer fehlt?
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Kategorien in Zahlen">
        <P>
          Berlin = 1, Hamburg = 2, München = 3? Dann hielte das Modell München für „dreimal Berlin“. Besser
          ist <strong>One-Hot-Encoding</strong>, eine eigene Spalte pro Kategorie:
        </P>
        <TryIt mode="python" id="python-daten-onehot" {...examples['python-daten-onehot']} />
      </Abschnitt>

      <Abschnitt titel="Auf dieselbe Skala bringen">
        <P>
          Das Baujahr liegt um 2000, die Fläche um 70. Ohne Vorbereitung würde die größere Zahl alles
          bestimmen. Beim <strong>Standardisieren</strong> zieht man den Mittelwert ab und teilt durch die
          Streuung:
        </P>
        <TryIt mode="python" id="python-daten-skalieren" {...examples['python-daten-skalieren']} />
        <P>
          Ein Wert von 1.5 bedeutet jetzt überall dasselbe: anderthalb Standardabweichungen über dem
          Durchschnitt.
        </P>
      </Abschnitt>

      <Abschnitt titel="Training und Test trennen">
        <P>
          Wer die Prüfungsfragen vorher kennt, beweist mit einer Eins nichts. Deshalb legst du einen Teil der
          Daten beiseite. Das Modell sieht ihn beim Lernen <strong>nie</strong>:
        </P>
        <TryIt mode="python" id="python-daten-aufteilen" {...examples['python-daten-aufteilen']} />
        <P>
          Das Mischen ist wichtig, weil Daten oft sortiert sind. Bei Zeitreihen gilt eine Ausnahme: Dort
          trainiert man mit der Vergangenheit und testet mit dem, was danach kam.
        </P>
        <Hinweis variante="warnung">
          <strong>Data Leakage</strong>: Sickert Wissen aus den Testdaten ins Training, wirkt das Modell
          besser, als es ist. Das passiert schon, wenn du den Mittelwert zum Skalieren aus allen Daten
          berechnest. Die Regel lautet: erst aufteilen, dann nur mit den Trainingsdaten rechnen.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Im Alltag: pandas">
        <P>
          Für größere Tabellen nimmt man <strong>pandas</strong>. Es kennt Spalten mit Namen, liest CSV und
          Excel und erinnert an SQL. Es läuft nicht in diesem Kurs, aber mit dem Wissen von oben kannst du den
          Code schon lesen:
        </P>
        <CodeBlock code={codeBloecke.pandas} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-daten-uebung"
          {...examples['python-daten-uebung']}
          task={
            <p>
              Schreibe <Code>prepare</Code>: Skaliere Trainings- und Testdaten, ohne dass etwas aus dem Test
              ins Training sickert.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Was ist ein Label?',
            answers: [
              'Der Name einer Spalte',
              'Die Antwort, die das Modell vorhersagen soll',
              'Eine Nummer für jede Zeile',
              'Ein Kommentar im Datensatz',
            ],
            correct: 1,
            explanation: 'Features sind die Eingaben, das Label ist die gesuchte Ausgabe.',
          },
          {
            question: 'Warum kodiert man Städte nicht als 1, 2, 3?',
            answers: [
              'Das braucht zu viel Speicher',
              'Es täuscht eine Reihenfolge und Abstände vor',
              'Modelle können keine ganzen Zahlen lesen',
              'Es dauert zu lange',
            ],
            correct: 1,
            explanation: 'One-Hot-Spalten behandeln alle Kategorien gleich.',
          },
          {
            question: 'Woraus berechnest du Mittelwert und Streuung zum Skalieren?',
            answers: [
              'Aus allen Daten',
              'Nur aus den Testdaten',
              'Nur aus den Trainingsdaten',
              'Aus Training und Test getrennt',
            ],
            correct: 2,
            explanation:
              'Die Testdaten stehen für die unbekannte Zukunft. Sie werden mit den Werten aus dem Training skaliert.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>X</Code>: eine Zeile pro Beispiel, eine Spalte pro Feature. <Code>y</Code>: die Antworten.
          </>,
          'Erst aufräumen: Schreibweisen, Duplikate, unmögliche und fehlende Werte.',
          'Kategorien per One-Hot kodieren, Zahlen standardisieren.',
          'Erst aufteilen, dann skalieren - Testdaten bleiben unberührt.',
        ]}
      />
    </>
  )
}
