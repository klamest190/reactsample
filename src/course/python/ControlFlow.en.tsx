import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './ControlFlow.code'

/** CHAPTER 13.3 - Conditions and loops (English version) */
export function ControlFlow() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A <Code>for</Code> loop takes one value after the other, and <Code>if</Code>, <Code>elif</Code> and{' '}
          <Code>else</Code> decide what happens to it:
        </P>
        <TryIt
          mode="python"
          id="python-kontrollfluss-einstieg"
          {...examples['python-kontrollfluss-einstieg']}
        />
        <P>
          The condition needs no brackets. <Code>elif</Code> is short for “else if”.
        </P>
      </Abschnitt>

      <Abschnitt titel="Writing conditions">
        <P>
          Conditions are combined with words: <Code>and</Code>, <Code>or</Code>, <Code>not</Code>. Comparisons
          can be chained as in maths. And every value counts as true or false in a condition:
        </P>
        <TryIt
          mode="python"
          id="python-kontrollfluss-bedingungen"
          {...examples['python-kontrollfluss-bedingungen']}
        />
        <Hinweis variante="warnung">
          Unlike in JavaScript, empty lists and empty dictionaries count as false too. That is why you write{' '}
          <Code>if items:</Code> instead of <Code>{'if len(items) > 0:'}</Code>.
        </Hinweis>
        <P>
          <Code>==</Code> checks whether two values are <strong>equal</strong> - it compares the contents, for
          lists too. <Code>is</Code> asks whether it is <strong>the same object</strong>. You need it almost
          only for <Code>x is None</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="Looping over values with for">
        <P>
          Python does not count with an index but goes through the values directly. If you do need a number,{' '}
          <Code>range</Code> and <Code>enumerate</Code> help. <Code>zip</Code> joins two lists side by side:
        </P>
        <TryIt mode="python" id="python-kontrollfluss-for" {...examples['python-kontrollfluss-for']} />
        <CodeBlock code={codeBloecke.schleifen} title="Python" />
      </Abschnitt>

      <Abschnitt titel="while, break and continue">
        <P>
          <Code>while</Code> repeats as long as a condition holds - good when nobody knows in advance how many
          rounds it will take:
        </P>
        <TryIt mode="python" id="python-kontrollfluss-while" {...examples['python-kontrollfluss-while']} />
        <P>
          If you forget to change the condition, the loop never ends. In this course the program is stopped
          after a few seconds, in a terminal Ctrl+C helps.
        </P>
      </Abschnitt>

      <Abschnitt titel="match: telling patterns apart">
        <P>
          <Code>match</Code> resembles <Code>switch</Code> but can do more: it compares the structure of a
          value and unpacks the parts right away. <Code>_</Code> matches anything:
        </P>
        <TryIt mode="python" id="python-kontrollfluss-match" {...examples['python-kontrollfluss-match']} />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-kontrollfluss-uebung"
          {...examples['python-kontrollfluss-uebung']}
          task={
            <p>
              When you train a model, you stop as soon as it no longer gets better. Here you rebuild this
              “early stopping”.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                Which numbers does <Code>range(1, 4)</Code> produce?
              </>
            ),
            answers: ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3', '2, 3, 4'],
            correct: 0,
            explanation: 'As with slicing: start included, end not.',
          },
          {
            question: (
              <>
                Which condition counts as <Code>False</Code>?
              </>
            ),
            answers: ['if [0]:', 'if "0":', 'if []:', 'if -1:'],
            correct: 2,
            explanation: (
              <>
                An empty list is false. <Code>[0]</Code> has one element, <Code>"0"</Code> has one character,
                and only the number 0 itself counts as false.
              </>
            ),
          },
          {
            question: 'You need position and value inside the loop. What fits best?',
            answers: ['zip', 'enumerate', 'while with a counter', 'range(len(...))'],
            correct: 1,
            explanation: (
              <>
                <Code>for i, value in enumerate(items)</Code> gives you both, without looking anything up by
                index.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>if</Code>, <Code>elif</Code>, <Code>else</Code> without brackets, combined with{' '}
            <Code>and</Code>, <Code>or</Code>, <Code>not</Code>.
          </>,
          <>
            Empty values, <Code>0</Code> and <Code>None</Code> count as false - empty lists too.
          </>,
          <>
            <Code>for</Code> goes over values, <Code>enumerate</Code> adds the position, <Code>zip</Code>{' '}
            joins lists.
          </>,
          <>
            <Code>break</Code> ends the loop, <Code>continue</Code> jumps to the next round.
          </>,
        ]}
      />
    </>
  )
}
