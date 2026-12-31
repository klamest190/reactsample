import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { examples } from './NumPy.code'

/** CHAPTER 13.9 - NumPy: computing with arrays (English version) */
export function NumPy() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          This is where the road to AI begins. Models are made of numbers, lots of numbers, and NumPy
          calculates with all of them at once:
        </P>
        <TryIt mode="python" id="python-numpy-einstieg" {...examples['python-numpy-einstieg']} />
        <P>
          An array holds values of <strong>one</strong> type only. In return, every calculation applies to
          every element. The editor loads NumPy on the first run, which takes a moment.
        </P>
      </Abschnitt>

      <Abschnitt titel="Shape and axis">
        <P>
          A table is an array with two dimensions: rows and columns. <Code>shape</Code> tells you the size,
          and you access values with <Code>[row, column]</Code>:
        </P>
        <TryIt mode="python" id="python-numpy-shape" {...examples['python-numpy-shape']} />
        <P>
          <Code>axis</Code> confuses almost everyone at first. A way to remember it:{' '}
          <strong>the axis you name disappears.</strong> With shape <Code>(3, 2)</Code>, <Code>axis=0</Code>{' '}
          leaves <Code>(2,)</Code> and <Code>axis=1</Code> leaves <Code>(3,)</Code>.
        </P>
        <Hinweis variante="tipp">
          Most bugs in AI code are wrong shapes. When you are hunting one, just print them:{' '}
          <Code>print(X.shape)</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Filtering with masks">
        <P>
          A comparison returns an array of <Code>True</Code> and <Code>False</Code>. Put it into the brackets
          and only the matching values remain:
        </P>
        <TryIt mode="python" id="python-numpy-masken" {...examples['python-numpy-masken']} />
      </Abschnitt>

      <Abschnitt titel="Matrix multiplication: the heart of AI">
        <P>
          Multiply two rows of numbers in pairs and add everything up - that is the{' '}
          <strong>dot product</strong>. It is how you rate something: every feature times its weight.{' '}
          <Code>@</Code> does this for many rows at once:
        </P>
        <TryIt mode="python" id="python-numpy-matrix" {...examples['python-numpy-matrix']} />
        <P>
          The rule for the sizes: <Code>(n, k) @ (k, m)</Code> gives <Code>(n, m)</Code>. The inner numbers
          must match. At its core, a neural network is nothing but a chain of such multiplications - and
          graphics cards are built for exactly that.
        </P>
        <Hinweis variante="warnung">
          <Code>*</Code> is <strong>not</strong> matrix multiplication. It multiplies element by element.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Broadcasting">
        <P>
          If two shapes do not match exactly, NumPy stretches the smaller one in its mind. That is how you
          subtract the mean from every row without a loop:
        </P>
        <TryIt mode="python" id="python-numpy-broadcasting" {...examples['python-numpy-broadcasting']} />
        <P>Shapes are compared from the back: two dimensions fit if they are equal or one of them is 1.</P>
      </Abschnitt>

      <Abschnitt titel="Randomness you can repeat">
        <P>
          Shuffling data, drawing weights: learning does not work without randomness. With a fixed{' '}
          <strong>seed</strong> you still get the same numbers every time - the only way to compare
          experiments:
        </P>
        <TryIt mode="python" id="python-numpy-zufall" {...examples['python-numpy-zufall']} />
      </Abschnitt>

      <Abschnitt titel="Why not just use a loop?">
        <P>Because NumPy runs the loop in fast, compiled code:</P>
        <TryIt mode="python" id="python-numpy-tempo" {...examples['python-numpy-tempo']} />
        <P>The times vary from device to device, but the gap stays wide.</P>
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-numpy-uebung"
          {...examples['python-numpy-uebung']}
          task={<p>Compare four models by their weighted test results - entirely without a loop.</p>}
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                <Code>X</Code> has shape <Code>(100, 3)</Code>. What is the shape of{' '}
                <Code>X.mean(axis=0)</Code>?
              </>
            ),
            answers: ['(100,)', '(3,)', '(100, 1)', '()'],
            correct: 1,
            explanation: 'Axis 0 (the rows) disappears, which leaves one mean per column.',
          },
          {
            question: 'Which multiplication is possible?',
            answers: ['(4, 3) @ (4, 3)', '(4, 3) @ (3, 2)', '(3, 4) @ (3, 4)', '(2, 5) @ (2,)'],
            correct: 1,
            explanation: 'The inner numbers must match: 3 and 3. The result has shape (4, 2).',
          },
          {
            question: (
              <>
                What does <Code>{'np.array([1, 5, 9]) > 4'}</Code> return?
              </>
            ),
            answers: ['True', '[5 9]', '[False True True]', 'An error'],
            correct: 2,
            explanation: 'A mask. Only when you put it into square brackets does it select values.',
          },
        ]}
      />

      <Merke
        punkte={[
          'Arrays calculate element by element, without a loop and much faster.',
          <>
            Always keep an eye on <Code>shape</Code>; the <Code>axis</Code> you name disappears.
          </>,
          <>
            <Code>@</Code> is the dot product for whole tables: <Code>(n, k) @ (k, m)</Code> →{' '}
            <Code>(n, m)</Code>.
          </>,
          <>
            Masks filter: <Code>{'X[X > 0]'}</Code>, combined with <Code>{'&'}</Code> and <Code>|</Code>.
          </>,
          'A fixed seed makes experiments repeatable.',
        ]}
      />
    </>
  )
}
