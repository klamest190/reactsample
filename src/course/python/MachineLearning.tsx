import { Abschnitt, Code, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { GradientDemo } from '../demos/GradientDemo'
import { codeBloecke, examples } from './MachineLearning.code'

/**
 * KAPITEL 13.11 - Maschinelles Lernen
 * Modell, Verlust, Gradientenabstieg, k nächste Nachbarn, Overfitting und Bewertung.
 */
export function MachineLearning() {
  return (
    <>
      <Abschnitt titel="Auf einen Blick">
        <P>
          Normalerweise schreibst du die Regeln, und der Computer liefert die Antworten. Beim maschinellen
          Lernen gibst du <strong>Beispiele mit Antworten</strong>, und der Computer sucht die Regel. Hier hat
          sie eine einzige Stellschraube, <Code>w</Code>:
        </P>
        <TryIt mode="python" id="python-ml-einstieg" {...examples['python-ml-einstieg']} />
        <Liste>
          <li>
            <strong>Modell</strong> - eine Formel mit Stellschrauben, den <strong>Parametern</strong>.
          </li>
          <li>
            <strong>Verlust</strong> (Loss) - eine Zahl dafür, wie falsch das Modell liegt. Kleiner ist
            besser.
          </li>
          <li>
            <strong>Training</strong> - die Parameter so lange verändern, bis der Verlust klein ist.
          </li>
        </Liste>
        <P>
          Mehr steckt auch hinter großen Sprachmodellen nicht. Sie haben nur Milliarden Stellschrauben statt
          einer.
        </P>
      </Abschnitt>

      <Abschnitt titel="Bergab zum besten Wert">
        <P>
          Alle Werte durchprobieren klappt bei einem Parameter, nicht bei Millionen. Der Trick heißt{' '}
          <strong>Gradientenabstieg</strong>: Berechne, in welche Richtung der Verlust steigt (den
          Gradienten), und geh einen kleinen Schritt in die andere Richtung.
        </P>
        <TryIt mode="python" id="python-ml-gradient" {...examples['python-ml-gradient']} />
        <P>
          Stell dir vor, du stehst im Nebel am Hang und willst ins Tal. Du siehst nichts, spürst aber das
          Gefälle unter den Füßen. Also gehst du immer ein Stück bergab.
        </P>
        <GradientDemo />
        <P>
          Die <strong>Lernrate</strong> bestimmt die Schrittweite. Zu klein: Es dauert ewig. Zu groß: Du
          springst über das Tal hinweg, und der Verlust wird immer größer. Probier alle drei Einstellungen
          aus.
        </P>
      </Abschnitt>

      <Abschnitt titel="Zahl oder Klasse?">
        <P>
          Punkte vorhersagen ist eine <strong>Regression</strong> (eine Zahl). Oft geht es aber um eine{' '}
          <strong>Klassifikation</strong>: Spam oder nicht, Apfel oder Zitrone. Das einfachste Verfahren fragt
          die <strong>k nächsten Nachbarn</strong> und lässt sie abstimmen:
        </P>
        <TryIt mode="python" id="python-ml-knn" {...examples['python-ml-knn']} />
        <P>
          Ähnlich heißt hier: kleiner Abstand. Dafür müssen alle Merkmale auf derselben Skala liegen (
          <Verweis id="python-daten" />
          ). Den Gedanken „ähnliche Dinge liegen nah beieinander“ brauchst du bei Sprachmodellen wieder.
        </P>
      </Abschnitt>

      <Abschnitt titel="Overfitting: auswendig gelernt">
        <P>
          Ein biegsameres Modell passt sich den Trainingsdaten besser an. Irgendwann lernt es aber auch die
          Zufälle mit. Dieses Beispiel passt Kurven unterschiedlichen Grades an verrauschte Punkte an:
        </P>
        <TryIt mode="python" id="python-ml-overfitting" {...examples['python-ml-overfitting']} />
        <Liste>
          <li>
            <strong>Grad 0</strong> ist zu starr: überall schlecht (<strong>Underfitting</strong>).
          </li>
          <li>
            <strong>Grad 1</strong> trifft das Muster: auf beiden Teilen gut.
          </li>
          <li>
            <strong>Grad 9</strong> ist im Training perfekt und bei neuen Daten unbrauchbar:{' '}
            <strong>Overfitting</strong>.
          </li>
        </Liste>
        <P>
          Deshalb zählt nur das Ergebnis auf Daten, die das Modell nie gesehen hat. Gegen Overfitting helfen
          mehr Daten, ein einfacheres Modell oder rechtzeitiges Aufhören.
        </P>
      </Abschnitt>

      <Abschnitt titel="Wie gut ist das Modell wirklich?">
        <P>
          Die <strong>Genauigkeit</strong> (Accuracy) kann täuschen. Ist nur eine von zwanzig Zahlungen
          Betrug, liegt ein Modell, das nie Alarm schlägt, zu 95 % richtig:
        </P>
        <TryIt mode="python" id="python-ml-bewerten" {...examples['python-ml-bewerten']} />
        <Liste>
          <li>
            <strong>Precision</strong> - wie viele der Alarme waren berechtigt?
          </li>
          <li>
            <strong>Recall</strong> - wie viele der echten Fälle wurden gefunden?
          </li>
        </Liste>
        <P>
          Was wichtiger ist, hängt vom Einsatz ab: Bei einer Vorsorgeuntersuchung soll kein Fall
          durchrutschen, ein Spamfilter soll keine echte Mail verschlucken.
        </P>
      </Abschnitt>

      <Abschnitt titel="Im Alltag: scikit-learn">
        <P>
          Du schreibst diese Verfahren selten selbst. <strong>scikit-learn</strong> bringt sie fertig mit,
          immer mit denselben Methoden <Code>fit</Code>, <Code>predict</Code> und <Code>score</Code>:
        </P>
        <CodeBlock code={codeBloecke.sklearn} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Übung">
        <TryIt
          mode="python"
          id="python-ml-uebung"
          {...examples['python-ml-uebung']}
          task={
            <p>
              Erweitere den Gradientenabstieg um einen zweiten Parameter: <Code>fit</Code> soll Steigung{' '}
              <strong>und</strong> Startwert einer Geraden finden.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Was sagt der Verlust (Loss) aus?',
            answers: [
              'Wie viele Daten verloren gingen',
              'Wie weit die Vorhersagen danebenliegen',
              'Wie lange das Training dauert',
              'Wie viele Parameter es gibt',
            ],
            correct: 1,
            explanation: 'Training heißt, diese Zahl zu verkleinern.',
          },
          {
            question: 'Der Verlust wird von Schritt zu Schritt größer. Woran liegt es wahrscheinlich?',
            answers: [
              'Zu wenige Daten',
              'Die Lernrate ist zu groß',
              'Die Lernrate ist zu klein',
              'Overfitting',
            ],
            correct: 1,
            explanation: 'Jeder Schritt springt über das Minimum hinaus. Verkleinere die Lernrate.',
          },
          {
            question: 'Training 99 % richtig, Test 62 %. Was ist das?',
            answers: ['Underfitting', 'Overfitting', 'Ein gutes Modell', 'Ein Rechenfehler'],
            correct: 1,
            explanation:
              'Das Modell hat die Beispiele auswendig gelernt, statt das Muster dahinter zu erfassen.',
          },
        ]}
      />

      <Merke
        punkte={[
          'Lernen heißt: Parameter so verändern, dass der Verlust sinkt.',
          'Gradientenabstieg geht in kleinen Schritten bergab, die Lernrate bestimmt die Schrittweite.',
          'Regression sagt eine Zahl voraus, Klassifikation eine Klasse.',
          'Gut im Training, schlecht im Test: Overfitting.',
          'Bei seltenen Fällen Precision und Recall statt Genauigkeit ansehen.',
        ]}
      />
    </>
  )
}
