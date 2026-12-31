import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Data.code'

/** CHAPTER 13.10 - Preparing data (English version) */
export function Data() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A model understands neither “Berlin” nor “3 rooms”, only numbers in a table. The inputs are called{' '}
          <strong>features</strong> and go into <Code>X</Code>, the answer you are looking for is the{' '}
          <strong>label</strong> and goes into <Code>y</Code>:
        </P>
        <TryIt mode="python" id="python-daten-einstieg" {...examples['python-daten-einstieg']} />
        <P>
          One row is one example, one column is one feature. You will find this naming, with a capital{' '}
          <Code>X</Code> and a small <Code>y</Code>, in every library.
        </P>
      </Abschnitt>

      <Abschnitt titel="Cleaning up">
        <P>
          Real data is incomplete, duplicated and misspelled. No model can make up later for what goes wrong
          here:
        </P>
        <TryIt mode="python" id="python-daten-aufraeumen" {...examples['python-daten-aufraeumen']} />
        <P>
          Why the median and not the mean? A single outlier shifts the mean a lot and the median hardly at
          all.
        </P>
        <Hinweis variante="warnung">
          A dataset reflects how it came about. If whole groups are missing, the model makes worse predictions
          for them. Always ask: where does the data come from, and who is missing?
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Turning categories into numbers">
        <P>
          Berlin = 1, Hamburg = 2, Munich = 3? Then the model would take Munich for “three times Berlin”.{' '}
          <strong>One-hot encoding</strong> is better, with a column of its own for each category:
        </P>
        <TryIt mode="python" id="python-daten-onehot" {...examples['python-daten-onehot']} />
      </Abschnitt>

      <Abschnitt titel="Bringing everything to the same scale">
        <P>
          The year is around 2000, the floor space around 70. Without preparation, the larger number would
          dominate everything. <strong>Standardizing</strong> means subtracting the mean and dividing by the
          spread:
        </P>
        <TryIt mode="python" id="python-daten-skalieren" {...examples['python-daten-skalieren']} />
        <P>A value of 1.5 now means the same everywhere: one and a half standard deviations above average.</P>
      </Abschnitt>

      <Abschnitt titel="Separating training and test">
        <P>
          Anyone who knows the exam questions beforehand proves nothing with a perfect grade. That is why you
          put part of the data aside. The model <strong>never</strong> sees it while learning:
        </P>
        <TryIt mode="python" id="python-daten-aufteilen" {...examples['python-daten-aufteilen']} />
        <P>
          Shuffling matters because data is often sorted. Time series are an exception: there you train on the
          past and test on what came after.
        </P>
        <Hinweis variante="warnung">
          <strong>Data leakage</strong>: if knowledge from the test data seeps into training, the model looks
          better than it is. This already happens when you compute the mean for scaling from all the data. The
          rule: split first, then calculate only with the training data.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="In everyday work: pandas">
        <P>
          For larger tables people use <strong>pandas</strong>. It knows columns by name, reads CSV and Excel
          and resembles SQL. It does not run in this course, but with what you have just learned you can
          already read the code:
        </P>
        <CodeBlock code={codeBloecke.pandas} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-daten-uebung"
          {...examples['python-daten-uebung']}
          task={
            <p>
              Write <Code>prepare</Code>: scale training and test data without anything leaking from the test
              into the training.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'What is a label?',
            answers: [
              'The name of a column',
              'The answer the model should predict',
              'A number for every row',
              'A comment in the dataset',
            ],
            correct: 1,
            explanation: 'Features are the inputs, the label is the output you are looking for.',
          },
          {
            question: 'Why not encode cities as 1, 2, 3?',
            answers: [
              'It takes too much memory',
              'It pretends there is an order and distances',
              'Models cannot read whole numbers',
              'It takes too long',
            ],
            correct: 1,
            explanation: 'One-hot columns treat all categories equally.',
          },
          {
            question: 'What do you compute the mean and spread for scaling from?',
            answers: [
              'From all the data',
              'Only from the test data',
              'Only from the training data',
              'From training and test separately',
            ],
            correct: 2,
            explanation:
              'The test data stands for the unknown future. It is scaled with the values from training.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>X</Code>: one row per example, one column per feature. <Code>y</Code>: the answers.
          </>,
          'Clean up first: spelling, duplicates, impossible and missing values.',
          'Encode categories one-hot, standardize numbers.',
          'Split first, then scale - the test data stays untouched.',
        ]}
      />
    </>
  )
}
