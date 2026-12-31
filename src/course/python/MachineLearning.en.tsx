import { Abschnitt, Code, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { GradientDemo } from '../demos/GradientDemo'
import { codeBloecke, examples } from './MachineLearning.code'

/** CHAPTER 13.11 - Machine learning (English version) */
export function MachineLearning() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          Normally you write the rules and the computer delivers the answers. In machine learning you provide{' '}
          <strong>examples with answers</strong>, and the computer looks for the rule. Here it has a single
          dial, <Code>w</Code>:
        </P>
        <TryIt mode="python" id="python-ml-einstieg" {...examples['python-ml-einstieg']} />
        <Liste>
          <li>
            <strong>Model</strong> - a formula with dials, the <strong>parameters</strong>.
          </li>
          <li>
            <strong>Loss</strong> - a number for how wrong the model is. Smaller is better.
          </li>
          <li>
            <strong>Training</strong> - changing the parameters until the loss is small.
          </li>
        </Liste>
        <P>
          There is no more to it with large language models. They simply have billions of dials instead of
          one.
        </P>
      </Abschnitt>

      <Abschnitt titel="Downhill to the best value">
        <P>
          Trying every value works for one parameter, not for millions. The trick is called{' '}
          <strong>gradient descent</strong>: compute in which direction the loss rises (the gradient) and take
          a small step the other way.
        </P>
        <TryIt mode="python" id="python-ml-gradient" {...examples['python-ml-gradient']} />
        <P>
          Imagine standing on a slope in the fog, wanting to get to the valley. You see nothing but feel the
          slope under your feet. So you keep going a little downhill.
        </P>
        <GradientDemo />
        <P>
          The <strong>learning rate</strong> determines the size of the steps. Too small: it takes forever.
          Too large: you jump across the valley, and the loss keeps growing. Try all three settings.
        </P>
      </Abschnitt>

      <Abschnitt titel="A number or a class?">
        <P>
          Predicting points is a <strong>regression</strong> (a number). Often, though, it is about{' '}
          <strong>classification</strong>: spam or not, apple or lemon. The simplest method asks the{' '}
          <strong>k nearest neighbors</strong> and lets them vote:
        </P>
        <TryIt mode="python" id="python-ml-knn" {...examples['python-ml-knn']} />
        <P>
          Similar means a small distance here. For that, all features must be on the same scale (
          <Verweis id="python-daten" />
          ). You will need the idea that “similar things lie close together” again for language models.
        </P>
      </Abschnitt>

      <Abschnitt titel="Overfitting: learned by heart">
        <P>
          A more flexible model fits the training data better. At some point, however, it learns the
          coincidences as well. This example fits curves of different degrees to noisy points:
        </P>
        <TryIt mode="python" id="python-ml-overfitting" {...examples['python-ml-overfitting']} />
        <Liste>
          <li>
            <strong>Degree 0</strong> is too rigid: bad everywhere (<strong>underfitting</strong>).
          </li>
          <li>
            <strong>Degree 1</strong> captures the pattern: good on both parts.
          </li>
          <li>
            <strong>Degree 9</strong> is perfect in training and useless on new data:{' '}
            <strong>overfitting</strong>.
          </li>
        </Liste>
        <P>
          That is why only the result on data the model has never seen counts. More data, a simpler model or
          stopping in time help against overfitting.
        </P>
      </Abschnitt>

      <Abschnitt titel="How good is the model really?">
        <P>
          <strong>Accuracy</strong> can be misleading. If only one in twenty payments is fraud, a model that
          never raises the alarm is right 95% of the time:
        </P>
        <TryIt mode="python" id="python-ml-bewerten" {...examples['python-ml-bewerten']} />
        <Liste>
          <li>
            <strong>Precision</strong> - how many of the alarms were justified?
          </li>
          <li>
            <strong>Recall</strong> - how many of the real cases were found?
          </li>
        </Liste>
        <P>
          Which one matters more depends on the use: a medical screening should not miss a case, a spam filter
          should not swallow a real mail.
        </P>
      </Abschnitt>

      <Abschnitt titel="In everyday work: scikit-learn">
        <P>
          You rarely write these methods yourself. <strong>scikit-learn</strong> has them ready-made, always
          with the same methods <Code>fit</Code>, <Code>predict</Code> and <Code>score</Code>:
        </P>
        <CodeBlock code={codeBloecke.sklearn} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-ml-uebung"
          {...examples['python-ml-uebung']}
          task={
            <p>
              Extend gradient descent by a second parameter: <Code>fit</Code> should find the slope{' '}
              <strong>and</strong> the intercept of a line.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'What does the loss tell you?',
            answers: [
              'How much data was lost',
              'How far off the predictions are',
              'How long training takes',
              'How many parameters there are',
            ],
            correct: 1,
            explanation: 'Training means making this number smaller.',
          },
          {
            question: 'The loss grows from step to step. What is the likely reason?',
            answers: [
              'Too little data',
              'The learning rate is too large',
              'The learning rate is too small',
              'Overfitting',
            ],
            correct: 1,
            explanation: 'Every step jumps past the minimum. Make the learning rate smaller.',
          },
          {
            question: 'Training 99% correct, test 62%. What is this?',
            answers: ['Underfitting', 'Overfitting', 'A good model', 'A calculation error'],
            correct: 1,
            explanation: 'The model has memorized the examples instead of grasping the pattern behind them.',
          },
        ]}
      />

      <Merke
        punkte={[
          'Learning means changing parameters so that the loss goes down.',
          'Gradient descent goes downhill in small steps, the learning rate sets their size.',
          'Regression predicts a number, classification a class.',
          'Good in training, bad in the test: overfitting.',
          'For rare cases, look at precision and recall instead of accuracy.',
        ]}
      />
    </>
  )
}
