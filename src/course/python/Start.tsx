import { Abschnitt, Code, Hinweis, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Start.code'

/**
 * KAPITEL 13.1 - Python kennenlernen
 * Das erste Programm, Einrückung, Tracebacks und Python auf dem eigenen Rechner.
 */
export function Start() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Ein Python-Programm ist eine Textdatei, die von oben nach unten ausgeführt wird. Keine Klammern um
          Blöcke, keine Semikolons, kein <Code>main</Code> - die erste Zeile läuft sofort:
        </P>
        <TryIt mode="python" id="python-start-einstieg" {...examples['python-start-einstieg']} />
        <P>
          Hier läuft <strong>echtes Python</strong> (CPython, übersetzt nach WebAssembly) direkt in deinem
          Browser. Ändere etwas und starte noch einmal.
        </P>
      </Abschnitt>

      <Abschnitt titel="Wofür man Python nimmt">
        <P>
          Python ist die Sprache der künstlichen Intelligenz. Nicht weil sie schnell wäre - sondern weil sie
          leicht zu lesen ist und die schnellen Teile in Bibliotheken wie NumPy und PyTorch stecken, die
          intern in C, C++ und auf der Grafikkarte rechnen. Python gibt die Anweisungen, die Bibliothek
          erledigt die Arbeit.
        </P>
        <Liste>
          <li>
            <strong>Daten und KI</strong> - Auswertungen, Modelle trainieren, Sprachmodelle ansprechen.
          </li>
          <li>
            <strong>Automatisierung</strong> - kleine Skripte, die Dateien umbenennen oder Berichte bauen.
          </li>
          <li>
            <strong>Webserver</strong> - mit FastAPI oder Django, vergleichbar mit Spring Boot.
          </li>
        </Liste>
        <P>
          Dieser Teil hat zwei Hälften: Die Kapitel 1 bis 8 bringen dir die Sprache bei, ab{' '}
          <Verweis id="python-numpy" /> geht es Schritt für Schritt zur KI.
        </P>
      </Abschnitt>

      <Abschnitt titel="Einrückung statt Klammern">
        <P>
          Was in anderen Sprachen <Code>{'{ }'}</Code> erledigt, macht in Python die{' '}
          <strong>Einrückung</strong>. Eine Zeile, die mit einem Doppelpunkt endet, eröffnet einen Block.
          Alles, was darunter gleich weit eingerückt ist, gehört dazu:
        </P>
        <TryIt mode="python" id="python-start-einrueckung" {...examples['python-start-einrueckung']} />
        <P>
          Üblich sind vier Leerzeichen. Setze die Temperatur auf 20 und starte noch einmal: Nur die letzte
          Zeile bleibt übrig.
        </P>
        <Hinweis variante="warnung">
          Eine falsche Einrückung ist in Python kein Schönheitsfehler, sondern ändert das Programm - oder
          verhindert mit einem <Code>IndentationError</Code>, dass es startet.
        </Hinweis>
        <P>Wenn du aus JavaScript kommst, sind das die auffälligsten Unterschiede:</P>
        <CodeBlock code={codeBloecke.vergleich} title="Python / JavaScript" />
      </Abschnitt>

      <Abschnitt titel="Fehlermeldungen lesen">
        <P>
          Bricht ein Programm ab, zeigt Python einen <strong>Traceback</strong>: den Weg durch die Aufrufe bis
          zur Fehlerstelle. Man liest ihn <strong>von unten nach oben</strong>:
        </P>
        <TryIt mode="python" id="python-start-fehler" {...examples['python-start-fehler']} />
        <Liste>
          <li>
            <strong>Letzte Zeile</strong> - was ist passiert? <Code>NameError</Code>, und oft gleich ein
            Vorschlag.
          </li>
          <li>
            <strong>Darüber</strong> - wo? Datei, Zeile und die markierte Stelle.
          </li>
          <li>
            <strong>Weiter oben</strong> - wer hat diese Stelle aufgerufen?
          </li>
        </Liste>
        <P>
          Bemerkenswert: „Start“ wurde noch ausgegeben. Python prüft Namen erst, wenn es an der Zeile ankommt.
          Nur die Schreibweise der ganzen Datei (die Syntax) wird vorab geprüft.
        </P>
      </Abschnitt>

      <Abschnitt titel="Der Stil der Sprache">
        <P>
          In Python gilt: Code wird öfter gelesen als geschrieben. Die Leitsätze dazu stecken als Scherz in
          der Sprache selbst:
        </P>
        <TryIt mode="python" id="python-start-zen" {...examples['python-start-zen']} />
        <P>
          Dazu gehört der gemeinsame Schreibstil <strong>PEP 8</strong>: Namen in <Code>snake_case</Code>,
          Klassen in <Code>PascalCase</Code>, vier Leerzeichen. Werkzeuge wie Ruff erledigen das automatisch.
        </P>
      </Abschnitt>

      <Abschnitt titel="Python auf deinem Rechner">
        <P>
          Für den Kurs brauchst du nichts zu installieren. Willst du Python lokal nutzen, lade es von
          python.org oder nimm unter macOS <Code>brew install python</Code>:
        </P>
        <CodeBlock code={codeBloecke.datei} title="Terminal" />
        <P>
          Pakete installiert man nicht für den ganzen Rechner, sondern pro Projekt in eine{' '}
          <strong>virtuelle Umgebung</strong>. Sie erfüllt denselben Zweck wie <Code>node_modules</Code>:
          Jedes Projekt hat seine eigenen Versionen.
        </P>
        <CodeBlock code={codeBloecke.umgebung} title="Terminal" />
        <Hinweis variante="tipp">
          Viele Projekte nutzen heute <Code>uv</Code>. Es legt die Umgebung selbst an und installiert deutlich
          schneller: <Code>uv init</Code>, <Code>uv add numpy</Code>, <Code>uv run main.py</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-start-uebung"
          {...examples['python-start-uebung']}
          task={
            <p>
              Berechne den Preis nach Abzug des Rabatts, speichere ihn in <Code>total</Code> und gib ihn aus.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Woran erkennt Python, welche Zeilen zu einem <Code>if</Code> gehören?
              </>
            ),
            answers: [
              'An den geschweiften Klammern',
              'An der Einrückung',
              'Am Wort end',
              'An der Leerzeile danach',
            ],
            correct: 1,
            explanation: 'Der Doppelpunkt eröffnet den Block, die Einrückung bestimmt, was dazugehört.',
          },
          {
            question: 'Wo steht im Traceback, was schiefgelaufen ist?',
            answers: ['In der ersten Zeile', 'In der Mitte', 'In der letzten Zeile', 'Nur in einer Logdatei'],
            correct: 2,
            explanation: 'Unten stehen Art und Beschreibung des Fehlers, darüber der Weg dorthin.',
          },
          {
            question: 'Wozu dient eine virtuelle Umgebung?',
            answers: [
              'Sie macht Python schneller',
              'Sie hält die Pakete eines Projekts getrennt von anderen',
              'Sie schützt vor Viren',
              'Sie startet Python im Browser',
            ],
            correct: 1,
            explanation:
              'So kann ein Projekt NumPy 1 brauchen und ein anderes NumPy 2, ohne dass sie sich stören.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            Ein Python-Programm läuft von oben nach unten, ohne <Code>main</Code>, Klammern oder Semikolons.
          </>,
          'Ein Doppelpunkt eröffnet einen Block, vier Leerzeichen Einrückung halten ihn zusammen.',
          'Tracebacks von unten nach oben lesen: erst was, dann wo, dann woher.',
          'Pakete gehören in eine virtuelle Umgebung pro Projekt.',
        ]}
      />
    </>
  )
}
