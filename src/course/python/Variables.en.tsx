import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Variables.code'

/** CHAPTER 13.2 - Variables, numbers and text (English version) */
export function Variables() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A variable comes into being as soon as you assign something to it - no <Code>let</Code> or{' '}
          <Code>const</Code>, no type. The type belongs to the <strong>value</strong>, not to the name:
        </P>
        <TryIt mode="python" id="python-variablen-einstieg" {...examples['python-variablen-einstieg']} />
        <P>
          <Code>None</Code> is Python’s <Code>null</Code>. There is no second kind of “nothing” like{' '}
          <Code>undefined</Code>: using an unknown name is an error.
        </P>
      </Abschnitt>

      <Abschnitt titel="Calculating">
        <P>
          Python distinguishes whole numbers (<Code>int</Code>) and decimal numbers (<Code>float</Code>).
          Whole numbers can get as large as you like:
        </P>
        <TryIt mode="python" id="python-variablen-zahlen" {...examples['python-variablen-zahlen']} />
        <Hinweis variante="info">
          <Code>//</Code> always rounds <strong>down</strong>, for negative numbers too: <Code>-7 // 2</Code>{' '}
          is <Code>-4</Code>. There is no <Code>n++</Code>, but there is <Code>n += 1</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Text with f-strings">
        <P>
          An <Code>f</Code> in front of the quotes turns a text into a template. <Code>{'{ }'}</Code> holds
          any expression, and the format follows after the colon. When you train models, <Code>.3f</Code> and{' '}
          <Code>.1%</Code> will be constant companions:
        </P>
        <TryIt mode="python" id="python-variablen-fstrings" {...examples['python-variablen-fstrings']} />
        <P>
          Single and double quotes mean the same. Three of them (<Code>"""</Code>) allow text across several
          lines - handy for long instructions to a language model.
        </P>
      </Abschnitt>

      <Abschnitt titel="Slicing: taking a piece">
        <P>
          Square brackets give you single characters or whole pieces. The start is included, the end is{' '}
          <strong>not</strong>. Negative numbers count from the back:
        </P>
        <TryIt mode="python" id="python-variablen-slicing" {...examples['python-variablen-slicing']} />
        <P>
          Remember this notation well. It works the same way for lists (<Verweis id="python-listen" />) and
          for tables full of numbers (<Verweis id="python-numpy" />
          ).
        </P>
      </Abschnitt>

      <Abschnitt titel="Cleaning and splitting text">
        <P>
          Raw data is almost always text with blemishes. You will need these methods every day. All of them
          return a <strong>new</strong> text, the original stays as it is:
        </P>
        <TryIt mode="python" id="python-variablen-methoden" {...examples['python-variablen-methoden']} />
      </Abschnitt>

      <Abschnitt titel="Converting between types">
        <P>
          JavaScript silently turns <Code>"36" + 1</Code> into <Code>"361"</Code>. Python refuses - and that
          is a good thing, because the mistake shows up at once:
        </P>
        <TryIt mode="python" id="python-variablen-typfehler" {...examples['python-variablen-typfehler']} />
        <CodeBlock code={codeBloecke.umwandeln} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-variablen-uebung"
          {...examples['python-variablen-uebung']}
          task={
            <p>
              Take a line from a price list apart and build <Code>name</Code>, <Code>total</Code> and a nicely
              formatted <Code>summary</Code> from it.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                What is <Code>7 // 2</Code>?
              </>
            ),
            answers: ['3.5', '3', '4', '1'],
            correct: 1,
            explanation: (
              <>
                <Code>//</Code> divides and rounds down. Use <Code>%</Code> for the remainder and{' '}
                <Code>/</Code> for the exact result.
              </>
            ),
          },
          {
            question: (
              <>
                What does <Code>"Python"[1:3]</Code> return?
              </>
            ),
            answers: ['Pyt', 'yth', 'yt', 'Py'],
            correct: 2,
            explanation: 'Counting starts at 0 and the end is not included: characters 1 and 2.',
          },
          {
            question: 'A number arrives as text from a file. What do you do?',
            answers: [
              'Nothing, Python calculates anyway',
              'Convert it with int() or float()',
              'Concatenate the text with + 0',
              'Call type()',
            ],
            correct: 1,
            explanation: (
              <>
                Python does not convert by itself. <Code>type()</Code> only shows the type.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            The type belongs to the value: <Code>int</Code>, <Code>float</Code>, <Code>str</Code>,{' '}
            <Code>bool</Code>, <Code>None</Code>. <Code>type(x)</Code> tells you which.
          </>,
          <>
            <Code>/</Code> divides exactly, <Code>//</Code> rounds down, <Code>%</Code> gives the remainder,{' '}
            <Code>**</Code> is the power.
          </>,
          <>
            f-strings put values into text and format them: <Code>{'f"{score:.1%}"'}</Code>.
          </>,
          <>
            Slicing <Code>[start:end]</Code>: start included, end not, negative numbers from the back.
          </>,
        ]}
      />
    </>
  )
}
