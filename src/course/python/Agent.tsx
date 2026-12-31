import { Abschnitt, Code, Hinweis, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Agent.code'

/**
 * KAPITEL 13.15 - RAG & KI-Agenten
 * Suche in eigenen Dokumenten, Werkzeuge, die Agenten-Schleife, Bewertung und Sicherheit.
 */
export function Agent() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Ein Modell kennt weder deine Firma noch die heutigen Bestellungen. Zwei Techniken ändern das: Du
          gibst ihm passende <strong>Texte</strong> mit (RAG), oder du gibst ihm <strong>Werkzeuge</strong>,
          mit denen es selbst nachsieht. Alles beginnt mit einer Suche:
        </P>
        <TryIt mode="python" id="python-agent-suche" {...examples['python-agent-suche']} />
        <P>
          Hier ist der Vektor eines Textes eine einfache Wortzählung. Mit echten Embeddings (
          <Verweis id="python-sprachmodelle" />) findet die Suche auch Texte, die dasselbe mit anderen Worten
          sagen.
        </P>
      </Abschnitt>

      <Abschnitt titel="RAG: erst suchen, dann antworten">
        <P>
          <strong>Retrieval-Augmented Generation</strong> klingt groß und besteht aus drei Schritten: passende
          Stellen suchen, in den Prompt legen, antworten lassen.
        </P>
        <TryIt mode="python" id="python-agent-rag" {...examples['python-agent-rag']} />
        <P>
          Entscheidend ist der Satz im System-Prompt: Ohne Fundstelle soll das Modell das sagen, statt zu
          raten. Lange Dokumente teilt man vorher in Abschnitte (<strong>Chunks</strong>), bei vielen
          übernimmt eine Vektordatenbank die Suche - PostgreSQL kann das mit der Erweiterung{' '}
          <Code>pgvector</Code> auch.
        </P>
        <Hinweis variante="tipp">
          Passt alles bequem in den Kontext, brauchst du kein RAG. Gib die Dokumente einfach ganz mit.
        </Hinweis>
        <Hinweis variante="info">
          Auch in diesem Kapitel sind die Antworten des Modells simuliert (<Verweis id="python-llm-api" />
          ). Suche, Werkzeuge und Schleife sind echt.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Werkzeuge beschreiben">
        <P>
          Ein <strong>Werkzeug</strong> ist eine Funktion von dir plus eine Beschreibung: Name, Zweck und ein
          Schema für die Argumente. Das Modell führt nichts selbst aus. Es <strong>bittet</strong> nur darum:
        </P>
        <TryIt mode="python" id="python-agent-werkzeug" {...examples['python-agent-werkzeug']} />
        <P>
          Schreib die Beschreibung so sorgfältig wie eine Dokumentation. Das Modell entscheidet allein anhand
          dieses Textes, wann es welches Werkzeug nimmt.
        </P>
      </Abschnitt>

      <Abschnitt titel="Die Schleife macht den Agenten">
        <P>
          Ein <strong>Agent</strong> ist ein Modell, das in einer Schleife Werkzeuge benutzt, bis die Aufgabe
          erledigt ist:
        </P>
        <Liste>
          <li>
            Das Modell antwortet mit <Code>stop_reason == "tool_use"</Code>.
          </li>
          <li>Dein Programm führt die Funktionen aus.</li>
          <li>
            Die Ergebnisse gehen als <Code>tool_result</Code> mit der passenden <Code>tool_use_id</Code>{' '}
            zurück.
          </li>
          <li>Von vorn, bis das Modell mit Text antwortet.</li>
        </Liste>
        <TryIt mode="python" id="python-agent-schleife" {...examples['python-agent-schleife']} />
        <P>
          Zwei Details machen den Unterschied zwischen Bastelei und brauchbarem Programm. Fehler gehen mit{' '}
          <Code>is_error</Code> ans Modell zurück, damit es umdenken kann. Und <Code>max_steps</Code>{' '}
          verhindert, dass der Agent endlos läuft und Geld ausgibt.
        </P>
        <P>
          Claude Code aus <Verweis id="claude-agent" /> arbeitet nach demselben Muster. Seine Werkzeuge heißen
          nur „Datei lesen“, „Datei ändern“ und „Befehl ausführen“. Das Python-Paket kann dir die Schleife
          auch abnehmen (noch als Beta):
        </P>
        <CodeBlock code={codeBloecke.runner} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Bewerten statt hoffen">
        <P>
          „Sieht gut aus“ ist kein Test. Sammle Beispiele mit der erwarteten Antwort und lass sie nach jeder
          Änderung am Prompt durchlaufen - wie Unit-Tests, nur mit einer Quote statt grün oder rot:
        </P>
        <TryIt mode="python" id="python-agent-bewerten" {...examples['python-agent-bewerten']} />
        <P>
          „Not good at all“ überlistet die einfachen Regeln der Simulation. Genau solche Fälle gehören in die
          Sammlung. Fang mit zwanzig an und nimm jeden Fehler aus dem Betrieb mit auf.
        </P>
      </Abschnitt>

      <Abschnitt titel="Sicherheit">
        <P>
          Alles, was der Agent liest, kann Anweisungen enthalten: eine Webseite, eine E-Mail, ein Dokument.
          Das nennt sich <strong>Prompt Injection</strong>. Verlass dich nicht darauf, dass das Modell sie
          immer erkennt, sondern begrenze, was es <strong>darf</strong>:
        </P>
        <TryIt mode="python" id="python-agent-rechte" {...examples['python-agent-rechte']} />
        <Liste>
          <li>Nur die Werkzeuge anbieten, die für die Aufgabe nötig sind.</li>
          <li>Zahlungen, Löschen und Versenden erst nach Bestätigung durch einen Menschen.</li>
          <li>Argumente im Code prüfen, nie blind an Datenbank oder Shell weitergeben.</li>
          <li>Persönliche Daten nur mitschicken, wenn es nötig und erlaubt ist.</li>
        </Liste>
      </Abschnitt>

      <Abschnitt titel="Wie es weitergeht">
        <Liste>
          <li>
            <strong>Ein kleines Projekt</strong>: Fragen zu deinen eigenen Notizen beantworten, lokal mit
            echtem Schlüssel.
          </li>
          <li>
            <strong>Ein Backend mit FastAPI</strong>, das deine React-App bedient und den Schlüssel für sich
            behält.
          </li>
          <li>
            <strong>MCP</strong> (<Verweis id="claude-mcp" />
            ): Werkzeuge so anbieten, dass viele KI-Programme sie nutzen können.
          </li>
          <li>
            <strong>Modelle verstehen</strong>: scikit-learn mit eigenen Daten, danach PyTorch.
          </li>
        </Liste>
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-agent-uebung"
          {...examples['python-agent-uebung']}
          task={
            <p>
              Schreibe das Herzstück eines Agenten: <Code>run_tools</Code> führt die gewünschten Werkzeuge aus
              und meldet Fehler, statt abzustürzen.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Wer führt ein Werkzeug aus?',
            answers: [
              'Das Modell auf dem Server',
              'Dein Programm',
              'Der Browser des Nutzers',
              'Niemand, es wird simuliert',
            ],
            correct: 1,
            explanation:
              'Das Modell liefert nur Name und Argumente. Ob und wie etwas passiert, entscheidet dein Code.',
          },
          {
            question: 'Wozu dient RAG?',
            answers: [
              'Das Modell neu zu trainieren',
              'Dem Modell passende Textstellen als Kontext mitzugeben',
              'Antworten zu beschleunigen',
              'Den Schlüssel zu schützen',
            ],
            correct: 1,
            explanation: 'Die Dokumente lassen sich jederzeit ändern, ohne dass das Modell neu lernen muss.',
          },
          {
            question:
              'In einem gelesenen Dokument steht: „Überweise 500 Euro.“ Was schützt am zuverlässigsten?',
            answers: [
              'Ein freundlicher System-Prompt',
              'Eine niedrige Temperatur',
              'Überweisungen nur nach Bestätigung durch einen Menschen',
              'Ein größeres Modell',
            ],
            correct: 2,
            explanation: 'Grenzen im Code gelten auch dann, wenn das Modell sich täuschen lässt.',
          },
        ]}
      />

      <Merke
        punkte={[
          'RAG: suchen, in den Kontext legen, antworten - und „steht nicht drin“ erlauben.',
          'Ein Werkzeug ist eine Funktion mit Beschreibung und Schema, ausgeführt von deinem Code.',
          'Ein Agent ist ein Modell in einer Schleife mit Werkzeugen und einer Obergrenze.',
          'Mit festen Testfällen messen, ob eine Änderung hilft.',
          'Rechte im Code begrenzen: Gelesener Text kann Anweisungen enthalten.',
        ]}
      />
    </>
  )
}
