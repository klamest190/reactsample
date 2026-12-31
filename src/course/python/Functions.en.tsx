import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Functions.code'

/** CHAPTER 13.4 - Functions (English version) */
export function Functions() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          <Code>def</Code> creates a function. The text right below it is the <strong>docstring</strong>: it
          explains what the function does, and editors show it while you type:
        </P>
        <TryIt mode="python" id="python-funktionen-einstieg" {...examples['python-funktionen-einstieg']} />
      </Abschnitt>

      <Abschnitt titel="Arguments">
        <P>
          Parameters can have default values. In a call you may name the arguments - then the order no longer
          matters and the call explains itself. AI libraries do this everywhere:
        </P>
        <TryIt mode="python" id="python-funktionen-argumente" {...examples['python-funktionen-argumente']} />
      </Abschnitt>

      <Abschnitt titel="Return values">
        <P>
          Several values are returned separated by commas. A function without <Code>return</Code> gives you{' '}
          <Code>None</Code>:
        </P>
        <TryIt mode="python" id="python-funktionen-mehrere" {...examples['python-funktionen-mehrere']} />
      </Abschnitt>

      <Abschnitt titel="Any number of arguments">
        <P>
          You will often see <Code>*args</Code> and <Code>**kwargs</Code> in other people’s code. One star
          collects all values without a name in a tuple, two stars collect all named ones in a dictionary. In
          a <strong>call</strong> it works the other way round:
        </P>
        <TryIt mode="python" id="python-funktionen-args" {...examples['python-funktionen-args']} />
        <P>
          You will meet <Code>function(**settings)</Code> again when a language model wants to call a function
          and sends the arguments as a dictionary (<Verweis id="python-agent" />
          ).
        </P>
      </Abschnitt>

      <Abschnitt titel="The default value trap">
        <P>
          Default values are created <strong>once</strong>, when <Code>def</Code> runs - not with every call.
          You will not notice with numbers and text, but you will with lists:
        </P>
        <TryIt
          mode="python"
          id="python-funktionen-default-falle"
          {...examples['python-funktionen-default-falle']}
        />
        <Hinweis variante="warnung">
          Never use a list or a dictionary as a default value. The pattern is <Code>items=None</Code>, and
          inside the function <Code>if items is None: items = []</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Functions as values">
        <P>
          Functions can be passed around like any other value. For short cases there is <Code>lambda</Code> -
          a function without a name that consists of exactly one expression:
        </P>
        <TryIt mode="python" id="python-funktionen-lambda" {...examples['python-funktionen-lambda']} />
        <P>
          You will meet <Code>key=</Code> most often with <Code>sorted</Code>, <Code>max</Code> and{' '}
          <Code>min</Code>: “do not compare the elements themselves, compare this.”
        </P>
      </Abschnitt>

      <Abschnitt titel="Type hints">
        <P>
          A type may follow a parameter, and the type of the result follows <Code>{'->'}</Code>. This
          resembles TypeScript, with one important difference:
        </P>
        <TryIt mode="python" id="python-funktionen-typen" {...examples['python-funktionen-typen']} />
        <P>
          Python does <strong>not</strong> check these hints when running. They help the editor, readers, and
          checkers such as mypy or Pyright. Some libraries read them as well - for example to turn a function
          into the description of an AI tool.
        </P>
      </Abschnitt>

      <Abschnitt titel="Scope of variables">
        <P>
          What is created inside a function only exists there. It may read variables from outside, but an
          assignment always creates a <strong>new</strong> local variable:
        </P>
        <CodeBlock code={codeBloecke.scope} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-funktionen-uebung"
          {...examples['python-funktionen-uebung']}
          task={
            <p>
              Write <Code>normalize</Code>: the function brings numbers into a fixed range. This is exactly
              what happens later with the inputs of models.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                What does a function without <Code>return</Code> give back?
              </>
            ),
            answers: ['0', 'None', 'An error', 'The last expression'],
            correct: 1,
            explanation: 'There is no implicit result as with arrow functions in JavaScript.',
          },
          {
            question: (
              <>
                Why is <Code>def add(x, items=[])</Code> dangerous?
              </>
            ),
            answers: [
              'Lists are not allowed as arguments',
              'All calls share the same list',
              'The list is read-only',
              'It is slow',
            ],
            correct: 1,
            explanation: (
              <>
                The default value is created once at <Code>def</Code> and keeps its changes until the next
                call.
              </>
            ),
          },
          {
            question: (
              <>
                <Code>def f(x: int)</Code> is called with <Code>f("a")</Code>. What happens?
              </>
            ),
            answers: [
              'TypeError at the call',
              'The text is converted',
              'Nothing special, the function just runs',
              'The program does not start',
            ],
            correct: 2,
            explanation:
              'Type hints are hints. There is only an error once the code cannot do anything with the value.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>def name(parameter, option=default):</Code> - feel free to name arguments in the call.
          </>,
          <>
            Return several results as a tuple and unpack them: <Code>low, high = min_max(…)</Code>.
          </>,
          <>
            No lists or dictionaries as default values, use <Code>None</Code> instead.
          </>,
          <>
            <Code>*</Code> and <Code>**</Code> collect arguments - or spread them in a call.
          </>,
          'Type hints help with reading and checking but have no effect when running.',
        ]}
      />
    </>
  )
}
