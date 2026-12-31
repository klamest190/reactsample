import { Abschnitt, Code, Hinweis, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { VectorDemo } from '../demos/VectorDemo'
import { examples } from './LanguageModels.code'

/**
 * KAPITEL 13.13 - Wie Sprachmodelle funktionieren
 * Bigramm-Modell, Tokens, Temperatur, Embeddings und Attention.
 */
export function LanguageModels() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Ein Sprachmodell beantwortet immer dieselbe Frage: <strong>Was kommt als Nächstes?</strong> Dieses
          hier zählt nur, welches Wort auf welches folgt. Trotzdem schreibt es schon Sätze:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-bigramm"
          {...examples['python-sprachmodelle-bigramm']}
        />
        <P>
          Die Sätze sind grammatisch fast richtig und inhaltlich Unsinn, weil das Modell nur ein Wort
          zurückblickt. Große Modelle berücksichtigen Hunderttausende - und statt zu zählen, rechnet ein
          neuronales Netz. Das Prinzip bleibt: Wahrscheinlichkeiten für das nächste Stück, eines ziehen,
          anhängen, von vorn.
        </P>
      </Abschnitt>

      <Abschnitt titel="Tokens: die Bausteine">
        <P>
          Modelle lesen keine Wörter, sondern <strong>Tokens</strong>: häufige Wortstücke mit einer Nummer. So
          lassen sich auch unbekannte Wörter aus Teilen zusammensetzen. Das Verfahren dahinter verbindet immer
          wieder das häufigste Paar:
        </P>
        <TryIt mode="python" id="python-sprachmodelle-tokens" {...examples['python-sprachmodelle-tokens']} />
        <P>
          Das erklärt manche Eigenheit: Fragt man ein Modell nach den Buchstaben eines Wortes, muss es über
          Teile Auskunft geben, die es gar nicht als Buchstaben sieht. Auch bezahlt wird pro Token (
          <Verweis id="python-llm-api" />
          ).
        </P>
      </Abschnitt>

      <Abschnitt titel="Temperatur: wie mutig wird gewählt?">
        <P>
          Aus den Punktzahlen macht Softmax Wahrscheinlichkeiten. Teilt man die Punkte vorher durch eine{' '}
          <strong>Temperatur</strong>, wird die Verteilung schärfer oder flacher:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-temperatur"
          {...examples['python-sprachmodelle-temperatur']}
        />
        <P>
          Niedrig heißt: fast immer das wahrscheinlichste Wort. Hoch heißt: abwechslungsreicher, aber auch
          fehleranfälliger. Weil gezogen wird, kann dieselbe Frage verschiedene Antworten liefern.
        </P>
        <Hinweis variante="warnung">
          Das Modell wählt, was <strong>wahrscheinlich klingt</strong>, nicht was wahr ist. Fehlt ihm Wissen,
          kann es überzeugend Falsches schreiben - eine <strong>Halluzination</strong>. Prüfe Fakten und gib
          dem Modell verlässliche Quellen mit (<Verweis id="python-agent" />
          ).
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Embeddings: Bedeutung als Zahlen">
        <P>
          Ein <strong>Embedding</strong> ist eine Liste von Zahlen, die für die Bedeutung eines Wortes oder
          Textes steht. Ähnliches liegt nah beieinander. Verglichen wird der Winkel, mit der{' '}
          <strong>Kosinus-Ähnlichkeit</strong>: 1 heißt gleiche Richtung, 0 heißt nichts gemeinsam.
        </P>
        <VectorDemo />
        <P>
          Die Zahlen hier sind von Hand erfunden. Echte Embeddings lernt ein Modell aus sehr viel Text, sie
          haben Hunderte bis Tausende Werte, und die einzelnen Spalten tragen keine Namen:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-embeddings"
          {...examples['python-sprachmodelle-embeddings']}
        />
        <P>
          Damit findet man Texte nach ihrem <strong>Sinn</strong> statt nach gleichen Wörtern - die Grundlage
          der Suche in eigenen Dokumenten.
        </P>
      </Abschnitt>

      <Abschnitt titel="Attention: der Zusammenhang zählt">
        <P>
          „Bank“ am Fluss oder „Bank“ mit Geld? Im <strong>Transformer</strong>, der Bauart heutiger
          Sprachmodelle, schaut jedes Token auf die anderen und mischt sich deren Bedeutung bei - umso
          stärker, je besser sie passen:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-attention"
          {...examples['python-sprachmodelle-attention']}
        />
        <P>
          Dasselbe Wort bekommt je nach Nachbarn einen anderen Vektor. In echten Modellen lernen drei Matrizen
          (Query, Key und Value), worauf geachtet wird, und das Ganze läuft viele Male nebeneinander und
          hintereinander.
        </P>
      </Abschnitt>

      <Abschnitt titel="Vom Lückentext zum Assistenten">
        <Liste>
          <li>
            <strong>Vortraining</strong>: das nächste Token vorhersagen, auf riesigen Textmengen. Dabei
            entsteht das Wissen.
          </li>
          <li>
            <strong>Feinabstimmung</strong>: Beispiele und Bewertungen machen daraus ein Modell, das
            Anweisungen befolgt und nachdenkt, bevor es antwortet.
          </li>
          <li>
            <strong>Nutzung</strong>: Das Modell lernt nicht mehr dazu. Es kennt nur sein Training und das,
            was in seinem <strong>Kontextfenster</strong> steht.
          </li>
        </Liste>
        <P>Eigenes Wissen bringst du deshalb meist nicht durch Training hinein, sondern über den Kontext.</P>
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-sprachmodelle-uebung"
          {...examples['python-sprachmodelle-uebung']}
          task={
            <p>
              Schreibe <Code>next_word</Code>: Die Funktion lernt aus einem Text, mit welcher
              Wahrscheinlichkeit welches Wort folgt.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Was sagt ein Sprachmodell in jedem Schritt voraus?',
            answers: [
              'Den ganzen Satz',
              'Wahrscheinlichkeiten für das nächste Token',
              'Die richtige Antwort',
              'Die Absicht des Nutzers',
            ],
            correct: 1,
            explanation: 'Eines davon wird gezogen und angehängt, dann beginnt es von vorn.',
          },
          {
            question: 'Was bewirkt eine niedrige Temperatur?',
            answers: [
              'Die Antworten werden kürzer',
              'Fast immer gewinnt das wahrscheinlichste Token',
              'Das Modell rechnet langsamer',
              'Halluzinationen sind ausgeschlossen',
            ],
            correct: 1,
            explanation: 'Vorhersehbar heißt nicht wahr: Auch das wahrscheinlichste Token kann falsch sein.',
          },
          {
            question: 'Zwei Texte haben Embeddings mit Kosinus-Ähnlichkeit 0.95. Was folgt daraus?',
            answers: [
              'Sie sind gleich lang',
              'Sie bedeuten vermutlich Ähnliches',
              'Sie enthalten dieselben Wörter',
              'Einer ist zu 95 % wahr',
            ],
            correct: 1,
            explanation: 'Verglichen wird die Bedeutung, nicht die Wortwahl.',
          },
        ]}
      />

      <Merke
        punkte={[
          'Sprachmodelle sagen Token für Token voraus, was wahrscheinlich folgt.',
          'Tokens sind Wortstücke, sie bestimmen Länge und Kosten.',
          'Wahrscheinlich ist nicht wahr: Halluzinationen gehören zum Prinzip.',
          'Embeddings machen Bedeutung vergleichbar, Attention bringt den Zusammenhang hinein.',
          'Ein fertiges Modell kennt nur sein Training und seinen Kontext.',
        ]}
      />
    </>
  )
}
