import { Abschnitt, Code, Hinweis, Liste, Merke, P, Tabelle } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './LlmApi.code'

/**
 * KAPITEL 13.14 - Ein Sprachmodell per API nutzen
 * Anfrage und Antwort, System-Prompt, Verlauf, Kosten, JSON nach Schema und Fehler.
 */
export function LlmApi() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Ein großes Modell trainierst du nicht selbst, du <strong>fragst</strong> es über das Netz. Mit dem
          Python-Paket von Anthropic sind das wenige Zeilen:
        </P>
        <TryIt mode="python" id="python-llm-api-einstieg" {...examples['python-llm-api-einstieg']} />
        <Hinweis variante="warnung">
          <strong>Hier antwortet kein echtes Modell.</strong> Im Kurs gibt es weder Schlüssel noch
          Netzzugriff. Das Paket <Code>anthropic</Code> ist nachgebaut: Aufrufe und Antworten sind aufgebaut
          wie beim Original, die Texte stammen aus einfachen Regeln. Der Code läuft auf deinem Rechner mit dem
          echten Paket - dort fallen die Antworten anders und deutlich besser aus.
        </Hinweis>
        <P>Für echte Anfragen brauchst du einen Schlüssel aus der Claude Console:</P>
        <CodeBlock code={codeBloecke.einrichten} title="Terminal" />
        <Hinweis variante="warnung">
          Der Schlüssel ist wie ein Passwort mit Kreditkarte. Er gehört in eine Umgebungsvariable, nie in den
          Code, nie nach Git und nie in eine Webseite. Eine React-App ruft deshalb dein Backend auf, und nur
          das Backend spricht mit der API.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Anfrage und Antwort">
        <Liste>
          <li>
            <Code>model</Code> - welches Modell antwortet. Große sind fähiger, kleine schneller und günstiger.
          </li>
          <li>
            <Code>max_tokens</Code> - die Obergrenze für die Antwort.
          </li>
          <li>
            <Code>messages</Code> - das Gespräch als Liste, jede Nachricht mit <Code>role</Code> und{' '}
            <Code>content</Code>.
          </li>
        </Liste>
        <P>
          Die Antwort ist eine Liste von <strong>Blöcken</strong>, nicht einfach ein Text. Vor dem Text kann
          ein <Code>thinking</Code>-Block stehen, weil das Modell erst nachdenkt. Suche deshalb immer nach dem
          Block vom Typ <Code>text</Code>:
        </P>
        <TryIt mode="python" id="python-llm-api-antwort" {...examples['python-llm-api-antwort']} />
        <P>
          Prüfe <Code>stop_reason</Code>: <Code>end_turn</Code> heißt fertig, <Code>max_tokens</Code> heißt
          abgeschnitten. Auch das Nachdenken zählt zu diesem Limit. Setzt du es bei einem echten Modell so
          niedrig wie hier, kommt womöglich gar kein Text zurück.
        </P>
      </Abschnitt>

      <Abschnitt titel="Der System-Prompt">
        <P>
          Mit <Code>system</Code> legst du fest, wer das Modell ist und wie es antworten soll. Das gilt für
          das ganze Gespräch:
        </P>
        <TryIt mode="python" id="python-llm-api-system" {...examples['python-llm-api-system']} />
      </Abschnitt>

      <Abschnitt titel="Das Modell hat kein Gedächtnis">
        <P>
          Jede Anfrage beginnt bei null. Dass ein Chat sich „erinnert“, liegt nur daran, dass das Programm
          jedes Mal den ganzen Verlauf mitschickt:
        </P>
        <TryIt mode="python" id="python-llm-api-verlauf" {...examples['python-llm-api-verlauf']} />
        <P>
          Hänge die Antwort als vollständige Liste <Code>response.content</Code> an, nicht nur ihren Text. So
          bleiben auch Denk- und Werkzeugblöcke erhalten.
        </P>
      </Abschnitt>

      <Abschnitt titel="Was kostet das?">
        <P>
          Abgerechnet werden Tokens, getrennt nach Eingabe und Ausgabe. Weil der Verlauf jedes Mal mitgeht,
          wächst die Eingabe eines langen Gesprächs schneller, als man denkt:
        </P>
        <TryIt mode="python" id="python-llm-api-kosten" {...examples['python-llm-api-kosten']} />
        <P>
          Die Preise ändern sich, sieh vor dem Rechnen auf platform.claude.com nach. Wie viele Tokens ein Text
          hat, sagt <Code>client.messages.count_tokens(…)</Code>. Wiederkehrende Eingaben macht{' '}
          <strong>Prompt Caching</strong> günstiger.
        </P>
      </Abschnitt>

      <Abschnitt titel="Gute Anweisungen schreiben">
        <P>
          Beschreibe die Aufgabe so, dass auch eine neue Kollegin sie ohne Rückfragen lösen könnte: Ziel, Form
          der Antwort, erlaubte Werte. Trenne deine Anweisung klar von den Daten, zum Beispiel mit Tags wie{' '}
          <Code>{'<review>'}</Code>:
        </P>
        <TryIt mode="python" id="python-llm-api-prompt" {...examples['python-llm-api-prompt']} />
        <Hinweis variante="tipp">
          Funktioniert ein Prompt nicht, hilft meist eines davon: ein bis drei Beispiele mitgeben, den Grund
          für eine Regel nennen oder die Aufgabe in Schritte teilen.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Antworten als Daten">
        <P>
          Soll ein Programm weiterarbeiten, brauchst du keinen Fließtext, sondern JSON. Mit einem{' '}
          <strong>Schema</strong> legst du fest, welche Felder es gibt. Die Antwort hält sich daran:
        </P>
        <TryIt mode="python" id="python-llm-api-schema" {...examples['python-llm-api-schema']} />
        <P>Das Schema garantiert die Form, nicht den Inhalt. Ob der Name stimmt, musst du trotzdem prüfen.</P>
      </Abschnitt>

      <Abschnitt titel="Wenn etwas schiefgeht">
        <TryIt mode="python" id="python-llm-api-fehler" {...examples['python-llm-api-fehler']} />
        <Tabelle
          kopf={['Status', 'Bedeutung', 'Was tun?']}
          zeilen={[
            ['400', 'Anfrage ungültig', 'Code korrigieren'],
            ['401', 'Schlüssel fehlt oder ist falsch', 'Umgebungsvariable prüfen'],
            ['429', 'Zu viele Anfragen', 'Warten und erneut versuchen'],
            ['500, 529', 'Störung oder Überlastung beim Anbieter', 'Warten und erneut versuchen'],
          ]}
        />
        <P>
          Das Paket wiederholt Anfragen bei 429 und Serverfehlern von selbst ein paar Mal. Ein{' '}
          <Code>stop_reason</Code> von <Code>refusal</Code> bedeutet, dass das Modell die Antwort abgelehnt
          hat.
        </P>
        <P>
          Lange Antworten zeigt man an, während sie entstehen (<strong>Streaming</strong>):
        </P>
        <CodeBlock code={codeBloecke.streaming} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-llm-api-uebung"
          {...examples['python-llm-api-uebung']}
          task={
            <p>
              Baue eine Klasse <Code>Chat</Code>, die sich den Verlauf merkt und die Tokens mitzählt.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Warum weiß das Modell in der zweiten Anfrage deinen Namen nicht mehr?',
            answers: [
              'max_tokens war zu klein',
              'Jede Anfrage steht für sich, der Verlauf wurde nicht mitgeschickt',
              'Namen werden aus Datenschutzgründen gelöscht',
              'Das Modell war überlastet',
            ],
            correct: 1,
            explanation: 'Für das Gedächtnis ist dein Programm zuständig.',
          },
          {
            question: (
              <>
                <Code>stop_reason</Code> ist <Code>max_tokens</Code>. Was bedeutet das?
              </>
            ),
            answers: [
              'Die Antwort ist vollständig',
              'Die Antwort wurde am Limit abgeschnitten',
              'Das Guthaben ist aufgebraucht',
              'Die Frage war zu lang',
            ],
            correct: 1,
            explanation: 'Erhöhe das Limit oder bitte um eine kürzere Antwort.',
          },
          {
            question: 'Wo gehört der API-Schlüssel einer Web-App hin?',
            answers: [
              'In den React-Code',
              'In eine Umgebungsvariable auf dem Server',
              'In localStorage',
              'Ins Git-Repository',
            ],
            correct: 1,
            explanation: 'Alles, was im Browser landet, kann jeder lesen.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            Eine Anfrage besteht aus <Code>model</Code>, <Code>max_tokens</Code> und <Code>messages</Code>,
            dazu oft <Code>system</Code>.
          </>,
          <>
            In <Code>response.content</Code> den Block vom Typ <Code>text</Code> suchen und{' '}
            <Code>stop_reason</Code> prüfen.
          </>,
          'Kein Gedächtnis: Der Verlauf geht jedes Mal mit - und kostet jedes Mal.',
          'Für Programme JSON nach Schema anfordern, den Inhalt trotzdem prüfen.',
          'Schlüssel nur in Umgebungsvariablen auf dem Server.',
        ]}
      />
    </>
  )
}
