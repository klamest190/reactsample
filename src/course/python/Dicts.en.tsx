import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Dicts.code'

/** CHAPTER 13.6 - Dictionaries and sets (English version) */
export function Dicts() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A dictionary maps keys to values - like an object in JavaScript. The keys are quoted, and you read
          with square brackets:
        </P>
        <TryIt mode="python" id="python-dicts-einstieg" {...examples['python-dicts-einstieg']} />
        <P>
          There is no access with a dot (<Code>user.name</Code>) for dictionaries. The order stays the way you
          inserted the keys.
        </P>
      </Abschnitt>

      <Abschnitt titel="When a key is missing">
        <P>
          <Code>user["email"]</Code> stops with a <Code>KeyError</Code> if the key does not exist. Which kind
          of access is right depends on whether a missing key is normal:
        </P>
        <CodeBlock code={codeBloecke.zugriff} title="Python" />
        <TryIt mode="python" id="python-dicts-get" {...examples['python-dicts-get']} />
        <P>
          <Code>a | b</Code> merges two dictionaries, like <Code>{'{...a, ...b}'}</Code> in JavaScript.
        </P>
      </Abschnitt>

      <Abschnitt titel="Counting and grouping">
        <P>
          “How often does what occur?” is the most common question asked of data. You can answer it by hand or
          with the ready-made tools from <Code>collections</Code>:
        </P>
        <TryIt mode="python" id="python-dicts-zaehlen" {...examples['python-dicts-zaehlen']} />
        <P>
          In <Verweis id="python-sprachmodelle" /> we will build a small language model from exactly this kind
          of count.
        </P>
      </Abschnitt>

      <Abschnitt titel="Reading nested data">
        <P>
          Data from an API is dictionaries inside lists inside dictionaries. Go step by step from the outside
          in and ask at every step: list (position) or dictionary (key)?
        </P>
        <TryIt mode="python" id="python-dicts-verschachtelt" {...examples['python-dicts-verschachtelt']} />
        <Hinweis variante="tipp">
          <Code>print(json.dumps(data, indent=2))</Code> shows confusing data neatly indented.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Sets: every value only once">
        <P>
          A set contains every value at most once and knows no order. It answers in an instant whether
          something is included, and it does set arithmetic:
        </P>
        <TryIt mode="python" id="python-dicts-sets" {...examples['python-dicts-sets']} />
        <P>
          <Code>{'{}'}</Code> is an empty <strong>dictionary</strong>. You write an empty set as{' '}
          <Code>set()</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-dicts-uebung"
          {...examples['python-dicts-uebung']}
          task={
            <p>
              A chat history is a list of dictionaries. Count the tokens by role - this is how you will later
              work out the cost of an AI application.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                How do you read <Code>city</Code> if the key may be missing?
              </>
            ),
            answers: ['user["city"]', 'user.city', 'user.get("city")', 'user.find("city")'],
            correct: 2,
            explanation: (
              <>
                <Code>get</Code> returns <Code>None</Code> instead of a <Code>KeyError</Code> - or the value
                you pass as the second argument.
              </>
            ),
          },
          {
            question: (
              <>
                What does <Code>{'for x in {"a": 1, "b": 2}'}</Code> give you?
              </>
            ),
            answers: ['The values 1 and 2', 'The keys a and b', 'Pairs', 'An error'],
            correct: 1,
            explanation: (
              <>
                Looping directly gives you the keys. Use <Code>.items()</Code> for both.
              </>
            ),
          },
          {
            question: 'How do you count how many different words a list contains?',
            answers: ['len(words)', 'len(set(words))', 'words.count()', 'sum(words)'],
            correct: 1,
            explanation: (
              <>
                The set drops duplicates, <Code>len</Code> counts what is left.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>d["key"]</Code> for keys that must exist, <Code>d.get("key", fallback)</Code> for optional
            ones.
          </>,
          <>
            <Code>for key, value in d.items()</Code> gives you both.
          </>,
          <>
            <Code>Counter</Code> counts, <Code>defaultdict(list)</Code> groups.
          </>,
          <>
            Sets remove duplicates and form union, intersection and difference with <Code>|</Code>,{' '}
            <Code>{'&'}</Code> and <Code>-</Code>.
          </>,
        ]}
      />
    </>
  )
}
