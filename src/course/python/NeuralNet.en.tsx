import { Abschnitt, Code, Hinweis, Liste, Merke, P, Tabelle } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './NeuralNet.code'

/** CHAPTER 13.12 - Neural networks (English version) */
export function NeuralNet() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          An artificial <strong>neuron</strong> is surprisingly simple: it multiplies every input by a{' '}
          <strong>weight</strong>, adds everything up together with a starting value (the{' '}
          <strong>bias</strong>) and passes the result through a function:
        </P>
        <TryIt mode="python" id="python-netz-neuron" {...examples['python-netz-neuron']} />
        <P>
          You know the weighted sum as the dot product from <Verweis id="python-numpy" />. Here we chose the
          weights ourselves. A network <strong>learns</strong> them.
        </P>
      </Abschnitt>

      <Abschnitt titel="Layers and activation">
        <P>
          Many neurons side by side form a <strong>layer</strong>, and many layers in a row form a deep
          network - hence “deep learning”. Between the layers, something has to happen that is not a straight
          line:
        </P>
        <TryIt mode="python" id="python-netz-aktivierung" {...examples['python-netz-aktivierung']} />
        <P>
          Without an <strong>activation function</strong>, any number of layers collapses into a single one.
          Only the bend enables the network to learn curved relationships.
        </P>
        <Tabelle
          kopf={['Function', 'Result', 'Typical use']}
          zeilen={[
            ['ReLU', 'negative becomes 0', 'inner layers'],
            ['tanh', 'between -1 and 1', 'small inner layers'],
            ['Sigmoid', 'between 0 and 1', 'output: yes or no'],
            ['Softmax', 'shares, sum 1', 'output: one of many classes'],
          ]}
        />
      </Abschnitt>

      <Abschnitt titel="A network learns XOR">
        <P>
          XOR is 1 if exactly one of the two inputs is 1. A single neuron cannot do it, because no straight
          line separates the cases. With eight neurons in the middle it works:
        </P>
        <TryIt mode="python" id="python-netz-xor" {...examples['python-netz-xor']} />
        <Liste>
          <li>
            <strong>Forward</strong>: compute a prediction from the inputs.
          </li>
          <li>
            <strong>Backward</strong> (backpropagation): work back from the error at the end to how much each
            weight contributes to it.
          </li>
          <li>
            <strong>Step</strong>: push every weight a little in the better direction - the gradient descent
            from <Verweis id="python-ml" />.
          </li>
        </Liste>
        <P>
          One pass through all the data is called an <strong>epoch</strong>. Change the <Code>8</Code> to{' '}
          <Code>1</Code> everywhere and watch the network fail.
        </P>
        <Hinweis variante="info">
          You do not have to memorize the formulas for the way back. Libraries such as PyTorch derive them for
          you. What matters is the idea: the error flows backwards through the same weights.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Softmax: turning scores into probabilities">
        <P>
          With several classes, the last layer produces one score per class. <strong>Softmax</strong> turns
          them into shares that add up to 1:
        </P>
        <TryIt mode="python" id="python-netz-softmax" {...examples['python-netz-softmax']} />
        <P>
          The loss measures surprise (<strong>cross-entropy</strong>): if the model was confident and wrong,
          it gets large. This is exactly how a language model picks its next word - just with a great many
          classes.
        </P>
      </Abschnitt>

      <Abschnitt titel="All together">
        <P>
          Three clouds of points, a network with 16 inner neurons, separate test data. This is the complete
          process in miniature:
        </P>
        <TryIt mode="python" id="python-netz-klassen" {...examples['python-netz-klassen']} />
        <P>
          This network has 99 <strong>parameters</strong>. Large language models have many billions, the
          process stays the same.
        </P>
      </Abschnitt>

      <Abschnitt titel="In everyday work: PyTorch">
        <P>
          With <strong>PyTorch</strong> you only describe the layers. It computes the way back automatically,
          on the graphics card if you like. The XOR network from above:
        </P>
        <CodeBlock code={codeBloecke.pytorch} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-netz-uebung"
          {...examples['python-netz-uebung']}
          task={
            <p>
              Build the parts of the forward pass yourself: <Code>relu</Code>, <Code>softmax</Code> and{' '}
              <Code>predict</Code>.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Why does a network need activation functions?',
            answers: [
              'To save memory',
              'Otherwise several layers are no more than a single one',
              'To create randomness',
              'To shuffle the data',
            ],
            correct: 1,
            explanation: 'Linear steps in a row are just another linear step.',
          },
          {
            question: 'What does backpropagation do?',
            answers: [
              'It plays the data backwards',
              'It computes each weight’s share of the error',
              'It deletes bad neurons',
              'It resets the training',
            ],
            correct: 1,
            explanation: 'These gradients tell the next step which direction to take.',
          },
          {
            question: (
              <>
                The output of softmax is <Code>[0.7, 0.2, 0.1]</Code>. What does it mean?
              </>
            ),
            answers: [
              'Class 0 is the most likely',
              'The model is right 70% of the time',
              'There are three neurons',
              'The loss is 0.7',
            ],
            correct: 0,
            explanation:
              'These are shares for this one input. How often the model is right only shows on the test data.',
          },
        ]}
      />

      <Merke
        punkte={[
          'A neuron: inputs times weights plus bias, then an activation.',
          'Compute forward, measure the error, distribute it backwards, adjust the weights - and start over.',
          'Softmax turns scores into probabilities.',
          'PyTorch takes the derivatives off your hands, not the understanding of data and evaluation.',
        ]}
      />
    </>
  )
}
