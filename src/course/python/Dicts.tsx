import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Dicts.code'

/**
 * KAPITEL 13.6 - Dictionaries & Sets
 * Schlüssel und Werte, zählen, gruppieren, verschachtelte Daten und Mengen.
 */
export function Dicts() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Ein Dictionary ordnet Schlüsseln Werte zu - wie ein Objekt in JavaScript. Die Schlüssel stehen in
          Anführungszeichen, gelesen wird mit eckigen Klammern:
        </P>
        <TryIt mode="python" id="python-dicts-einstieg" {...examples['python-dicts-einstieg']} />
        <P>
          Den Zugriff mit Punkt (<Code>user.name</Code>) gibt es bei Dictionaries nicht. Die Reihenfolge
          bleibt so, wie du die Schlüssel eingefügt hast.
        </P>
      </Abschnitt>

      <Abschnitt titel="Wenn ein Schlüssel fehlt">
        <P>
          <Code>user["email"]</Code> bricht mit einem <Code>KeyError</Code> ab, wenn es den Schlüssel nicht
          gibt. Welcher Zugriff richtig ist, hängt davon ab, ob das Fehlen normal ist:
        </P>
        <CodeBlock code={codeBloecke.zugriff} title="Python" />
        <TryIt mode="python" id="python-dicts-get" {...examples['python-dicts-get']} />
        <P>
          <Code>a | b</Code> führt zwei Dictionaries zusammen und entspricht <Code>{'{...a, ...b}'}</Code> in
          JavaScript.
        </P>
      </Abschnitt>

      <Abschnitt titel="Zählen und gruppieren">
        <P>
          „Wie oft kommt was vor?“ ist die häufigste Frage an Daten. Du kannst sie von Hand beantworten oder
          mit den fertigen Werkzeugen aus <Code>collections</Code>:
        </P>
        <TryIt mode="python" id="python-dicts-zaehlen" {...examples['python-dicts-zaehlen']} />
        <P>
          Aus genau solchen Zählungen bauen wir in <Verweis id="python-sprachmodelle" /> ein kleines
          Sprachmodell.
        </P>
      </Abschnitt>

      <Abschnitt titel="Verschachtelte Daten lesen">
        <P>
          Daten aus einer API sind Dictionaries in Listen in Dictionaries. Geh Schritt für Schritt von außen
          nach innen und frag dich bei jedem Schritt: Liste (Position) oder Dictionary (Schlüssel)?
        </P>
        <TryIt mode="python" id="python-dicts-verschachtelt" {...examples['python-dicts-verschachtelt']} />
        <Hinweis variante="tipp">
          Unübersichtliche Daten zeigt <Code>print(json.dumps(data, indent=2))</Code> ordentlich eingerückt
          an.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Sets: jeder Wert nur einmal">
        <P>
          Ein Set enthält jeden Wert höchstens einmal und kennt keine Reihenfolge. Es beantwortet
          blitzschnell, ob etwas enthalten ist, und rechnet mit Mengen:
        </P>
        <TryIt mode="python" id="python-dicts-sets" {...examples['python-dicts-sets']} />
        <P>
          <Code>{'{}'}</Code> ist ein leeres <strong>Dictionary</strong>. Ein leeres Set schreibst du{' '}
          <Code>set()</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-dicts-uebung"
          {...examples['python-dicts-uebung']}
          task={
            <p>
              Ein Chatverlauf ist eine Liste von Dictionaries. Zähle die Tokens getrennt nach Rolle - so
              rechnet man später die Kosten einer KI-Anwendung aus.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Wie liest du <Code>city</Code>, wenn der Schlüssel fehlen darf?
              </>
            ),
            answers: ['user["city"]', 'user.city', 'user.get("city")', 'user.find("city")'],
            correct: 2,
            explanation: (
              <>
                <Code>get</Code> liefert <Code>None</Code> statt eines <Code>KeyError</Code> - oder den Wert,
                den du als zweites Argument angibst.
              </>
            ),
          },
          {
            question: (
              <>
                Was liefert <Code>{'for x in {"a": 1, "b": 2}'}</Code>?
              </>
            ),
            answers: ['Die Werte 1 und 2', 'Die Schlüssel a und b', 'Paare', 'Einen Fehler'],
            correct: 1,
            explanation: (
              <>
                Direkt durchlaufen liefert die Schlüssel. Für beides nimmt man <Code>.items()</Code>.
              </>
            ),
          },
          {
            question: 'Wie zählst du, wie viele verschiedene Wörter eine Liste enthält?',
            answers: ['len(words)', 'len(set(words))', 'words.count()', 'sum(words)'],
            correct: 1,
            explanation: (
              <>
                Das Set wirft doppelte Werte hinaus, <Code>len</Code> zählt den Rest.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>d["key"]</Code> für Pflichtschlüssel, <Code>d.get("key", ersatz)</Code> für freiwillige.
          </>,
          <>
            <Code>for key, value in d.items()</Code> liefert beides.
          </>,
          <>
            <Code>Counter</Code> zählt, <Code>defaultdict(list)</Code> gruppiert.
          </>,
          <>
            Sets entfernen Duplikate und bilden mit <Code>|</Code>, <Code>{'&'}</Code> und <Code>-</Code>{' '}
            Vereinigung, Schnitt und Differenz.
          </>,
        ]}
      />
    </>
  )
}
