import { Abschnitt, Code, Hinweis, Merke, P, Tabelle } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Files.code'

/**
 * KAPITEL 13.8 - Fehler, Dateien & Module
 * try/except, with, JSON, CSV, eigene Module und Projektaufbau.
 */
export function Files() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          <Code>with</Code> öffnet eine Datei und schließt sie am Ende des Blocks zuverlässig wieder - auch
          wenn dazwischen etwas schiefgeht:
        </P>
        <TryIt mode="python" id="python-dateien-einstieg" {...examples['python-dateien-einstieg']} />
        <P>
          Die Dateien liegen hier in einem kleinen Dateisystem im Browser. Es ist bei jedem Lauf wieder leer.
        </P>
      </Abschnitt>

      <Abschnitt titel="Fehler abfangen">
        <P>
          Was schiefgehen darf, kommt in ein <Code>try</Code>. <Code>except</Code> nennt die Art des Fehlers,
          auf die du vorbereitet bist:
        </P>
        <TryIt mode="python" id="python-dateien-try" {...examples['python-dateien-try']} />
        <Hinweis variante="warnung">
          Fang nur ab, womit du rechnest. Ein nacktes <Code>except:</Code> verschluckt auch deine eigenen
          Tippfehler:
        </Hinweis>
        <CodeBlock code={codeBloecke.zuBreit} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Fehler auslösen">
        <P>
          Mit <Code>raise</Code> meldest du selbst einen Fehler. Eine eigene Klasse lohnt sich, wenn der
          Aufrufer ihn von anderen unterscheiden soll:
        </P>
        <TryIt mode="python" id="python-dateien-raise" {...examples['python-dateien-raise']} />
      </Abschnitt>

      <Abschnitt titel="Textdateien">
        <P>
          <Code>pathlib.Path</Code> steht für einen Pfad und kann lesen, schreiben und nachsehen, ob es die
          Datei gibt. Große Dateien liest man zeilenweise:
        </P>
        <TryIt mode="python" id="python-dateien-zeilen" {...examples['python-dateien-zeilen']} />
        <Hinweis variante="tipp">
          Gib bei Textdateien <Code>encoding="utf-8"</Code> an, sonst kann aus einem „ü“ auf einem anderen
          Rechner Zeichensalat werden.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="CSV und JSON">
        <P>
          Tabellen kommen oft als CSV. <Code>DictReader</Code> macht aus jeder Zeile ein Dictionary:
        </P>
        <TryIt mode="python" id="python-dateien-csv" {...examples['python-dateien-csv']} />
        <Tabelle
          kopf={['Funktion', 'Richtung']}
          zeilen={[
            [
              <>
                <Code>json.load(file)</Code>
              </>,
              'Datei → Python-Werte',
            ],
            [
              <>
                <Code>json.loads(text)</Code>
              </>,
              'Text → Python-Werte (s wie String)',
            ],
            [
              <>
                <Code>json.dump(data, file)</Code>
              </>,
              'Python-Werte → Datei',
            ],
            [
              <>
                <Code>json.dumps(data)</Code>
              </>,
              'Python-Werte → Text',
            ],
          ]}
        />
      </Abschnitt>

      <Abschnitt titel="Module und Pakete">
        <P>
          Jede Datei ist ein Modul. <Code>import</Code> führt sie einmal aus und macht ihre Namen verfügbar:
        </P>
        <TryIt mode="python" id="python-dateien-module" {...examples['python-dateien-module']} />
        <P>
          <Code>if __name__ == "__main__":</Code> trennt „direkt gestartet“ von „importiert“. Ein größeres
          Projekt sieht so aus:
        </P>
        <CodeBlock code={codeBloecke.projekt} title="my_project" />
        <P>
          Python bringt schon viel mit: <Code>json</Code>, <Code>csv</Code>, <Code>re</Code>,{' '}
          <Code>datetime</Code>, <Code>random</Code>, <Code>sqlite3</Code>. Alles Weitere holt{' '}
          <Code>pip install</Code> aus dem Verzeichnis PyPI. Tests schreibt man mit <Code>pytest</Code> - ein
          schlichtes <Code>assert</Code> genügt:
        </P>
        <CodeBlock code={codeBloecke.test} title="tests/test_prices.py" />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-dateien-uebung"
          {...examples['python-dateien-uebung']}
          task={
            <p>
              Trainingsdaten liegen oft als <strong>JSON Lines</strong> vor: ein JSON-Objekt pro Zeile. Lies
              eine Datei, in der ein paar Zeilen kaputt sind, ohne dass das Programm abbricht.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Was bewirkt <Code>with open(…) as file</Code>?
              </>
            ),
            answers: [
              'Die Datei wird schneller gelesen',
              'Die Datei wird am Ende automatisch geschlossen',
              'Die Datei wird gesperrt',
              'Fehler werden ignoriert',
            ],
            correct: 1,
            explanation: 'Auch bei einem Fehler im Block. Der Fehler selbst wird weitergereicht.',
          },
          {
            question: (
              <>
                Warum ist ein nacktes <Code>except:</Code> schlecht?
              </>
            ),
            answers: [
              'Es ist langsam',
              'Es versteckt auch Fehler, mit denen niemand gerechnet hat',
              'Es ist verboten',
              'Es fängt nur ValueError',
            ],
            correct: 1,
            explanation: 'Das Programm läuft mit falschen Daten weiter, und niemand erfährt, warum.',
          },
          {
            question: 'Du hast JSON als Text in einer Variablen. Welche Funktion passt?',
            answers: ['json.load', 'json.loads', 'json.dump', 'json.read'],
            correct: 1,
            explanation: (
              <>
                Das s steht für String. <Code>load</Code> ohne s erwartet eine geöffnete Datei.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>try</Code>/<Code>except</Code> mit der genauen Fehlerart, nie ohne.
          </>,
          <>
            Dateien immer mit <Code>with</Code> öffnen und <Code>encoding="utf-8"</Code> angeben.
          </>,
          'CSV liefert nur Text - Zahlen selbst umwandeln.',
          <>
            Jede Datei ist ein Modul, <Code>if __name__ == "__main__":</Code> schützt den Startcode.
          </>,
        ]}
      />
    </>
  )
}
