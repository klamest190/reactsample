import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Lists.code'

/** CHAPTER 13.5 - Lists, tuples and comprehensions (English version) */
export function Lists() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A list is the counterpart of a JavaScript array: ordered, changeable, any length. The example also
          shows everybody’s favorite Python tool, the <strong>comprehension</strong>:
        </P>
        <TryIt mode="python" id="python-listen-einstieg" {...examples['python-listen-einstieg']} />
      </Abschnitt>

      <Abschnitt titel="Changing lists">
        <P>
          Watch the difference between functions that <strong>return something new</strong> and methods that{' '}
          <strong>change the list itself</strong>. The latter return <Code>None</Code>:
        </P>
        <TryIt mode="python" id="python-listen-aendern" {...examples['python-listen-aendern']} />
        <Hinweis variante="warnung">
          A classic: <Code>numbers = numbers.sort()</Code> - after that, <Code>numbers</Code> is{' '}
          <Code>None</Code>. Correct is <Code>numbers.sort()</Code> on its own, or{' '}
          <Code>numbers = sorted(numbers)</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Tuples and unpacking">
        <P>
          A tuple is written in round brackets and cannot be changed any more. You use it for things that
          belong together: coordinates, a text with its label, several return values.
        </P>
        <TryIt mode="python" id="python-listen-tupel" {...examples['python-listen-tupel']} />
      </Abschnitt>

      <Abschnitt titel="Comprehensions">
        <P>
          A comprehension builds a new list from an existing one. It replaces <Code>map</Code> and{' '}
          <Code>filter</Code> in one go and almost reads like a sentence:
        </P>
        <CodeBlock code={codeBloecke.aufbau} title="Python" />
        <TryIt mode="python" id="python-listen-comprehension" {...examples['python-listen-comprehension']} />
        <P>
          An <Code>if</Code> at the <strong>end</strong> filters. An <Code>if … else</Code> at the{' '}
          <strong>front</strong> decides which value goes in. When the line gets hard to read, an ordinary
          loop is the better choice.
        </P>
      </Abschnitt>

      <Abschnitt titel="Generators: one value at a time">
        <P>
          Nobody has to build a list just to add it up. Without square brackets you get a{' '}
          <strong>generator</strong> that only produces its values on demand. With <Code>yield</Code> you
          write your own:
        </P>
        <TryIt mode="python" id="python-listen-generator" {...examples['python-listen-generator']} />
        <P>
          This is how a huge dataset is processed during training: in small <strong>batches</strong>, without
          loading everything into memory at once.
        </P>
      </Abschnitt>

      <Abschnitt titel="A copy, or the same thing?">
        <P>
          An assignment copies nothing. It only gives the same list a second name - exactly as in JavaScript (
          <Verweis id="js-referenzen" />
          ):
        </P>
        <TryIt mode="python" id="python-listen-kopie" {...examples['python-listen-kopie']} />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-listen-uebung"
          {...examples['python-listen-uebung']}
          task={<p>Prepare customer reviews for a model: texts and labels separately, in the same order.</p>}
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                What is in <Code>x</Code> after <Code>x = [3, 1, 2].sort()</Code>?
              </>
            ),
            answers: ['[1, 2, 3]', '[3, 1, 2]', 'None', 'An error'],
            correct: 2,
            explanation: (
              <>
                <Code>.sort()</Code> sorts in place and returns nothing. <Code>sorted()</Code> gives you a new
                list.
              </>
            ),
          },
          {
            question: 'Which comprehension keeps only the positive numbers?',
            answers: [
              '[n > 0 for n in numbers]',
              '[n for n in numbers if n > 0]',
              '[if n > 0 n for n in numbers]',
              '[n if n > 0 for n in numbers]',
            ],
            correct: 1,
            explanation: (
              <>
                The filter goes at the end. The first version returns <Code>True</Code> and <Code>False</Code>
                , the last two are invalid.
              </>
            ),
          },
          {
            question: (
              <>
                <Code>b = a</Code>, then <Code>b.append(4)</Code>. What about <Code>a</Code>?
              </>
            ),
            answers: ['Unchanged', 'a now contains the 4 as well', 'a is empty', 'That is an error'],
            correct: 1,
            explanation: (
              <>
                Both names point to the same list. <Code>a.copy()</Code> makes a copy.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            Lists <Code>[…]</Code> can be changed, tuples <Code>(…)</Code> cannot.
          </>,
          <>
            <Code>sorted(x)</Code> returns a new list, <Code>x.sort()</Code> changes <Code>x</Code> and
            returns <Code>None</Code>.
          </>,
          <>
            <Code>[expression for x in items if condition]</Code> replaces map and filter.
          </>,
          <>
            Unpacking works everywhere: <Code>x, y = point</Code>, <Code>for text, label in data</Code>.
          </>,
          'An assignment is not a copy.',
        ]}
      />
    </>
  )
}
