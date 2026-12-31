import { Abschnitt, Code, Hinweis, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { VectorDemo } from '../demos/VectorDemo'
import { examples } from './LanguageModels.code'

/** CHAPTER 13.13 - How language models work (English version) */
export function LanguageModels() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A language model always answers the same question: <strong>what comes next?</strong> This one only
          counts which word follows which. It still writes sentences:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-bigramm"
          {...examples['python-sprachmodelle-bigramm']}
        />
        <P>
          The sentences are almost correct grammatically and nonsense in content, because the model only looks
          back one word. Large models take hundreds of thousands into account - and instead of counting, a
          neural network does the math. The principle stays: probabilities for the next piece, draw one,
          append it, start over.
        </P>
      </Abschnitt>

      <Abschnitt titel="Tokens: the building blocks">
        <P>
          Models do not read words but <strong>tokens</strong>: frequent pieces of words, each with a number.
          That way, unknown words can be put together from parts too. The method behind it keeps joining the
          most frequent pair:
        </P>
        <TryIt mode="python" id="python-sprachmodelle-tokens" {...examples['python-sprachmodelle-tokens']} />
        <P>
          This explains some quirks: if you ask a model about the letters of a word, it has to tell you about
          parts it never sees as letters. You also pay per token (<Verweis id="python-llm-api" />
          ).
        </P>
      </Abschnitt>

      <Abschnitt titel="Temperature: how bold is the choice?">
        <P>
          Softmax turns the scores into probabilities. If you divide the scores by a{' '}
          <strong>temperature</strong> first, the distribution becomes sharper or flatter:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-temperatur"
          {...examples['python-sprachmodelle-temperatur']}
        />
        <P>
          Low means almost always the most likely word. High means more varied, but also more error-prone.
          Because the model draws, the same question can produce different answers.
        </P>
        <Hinweis variante="warnung">
          The model picks what <strong>sounds likely</strong>, not what is true. If it lacks knowledge, it can
          write convincing falsehoods - a <strong>hallucination</strong>. Check facts and give the model
          reliable sources (<Verweis id="python-agent" />
          ).
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Embeddings: meaning as numbers">
        <P>
          An <strong>embedding</strong> is a list of numbers that stands for the meaning of a word or text.
          Similar things lie close together. You compare the angle, using <strong>cosine similarity</strong>:
          1 means the same direction, 0 means nothing in common.
        </P>
        <VectorDemo />
        <P>
          The numbers here were made up by hand. Real embeddings are learned from huge amounts of text, they
          have hundreds to thousands of values, and the single columns carry no names:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-embeddings"
          {...examples['python-sprachmodelle-embeddings']}
        />
        <P>
          This lets you find texts by their <strong>meaning</strong> instead of by matching words - the basis
          for searching your own documents.
        </P>
      </Abschnitt>

      <Abschnitt titel="Attention: context matters">
        <P>
          A “bank” by the river or a “bank” with money? In the <strong>transformer</strong>, the architecture
          of today’s language models, every token looks at the others and mixes in their meaning - the more
          so, the better they match:
        </P>
        <TryIt
          mode="python"
          id="python-sprachmodelle-attention"
          {...examples['python-sprachmodelle-attention']}
        />
        <P>
          The same word gets a different vector depending on its neighbors. In real models, three matrices
          (query, key and value) learn what to pay attention to, and the whole thing runs many times side by
          side and in a row.
        </P>
      </Abschnitt>

      <Abschnitt titel="From guessing words to assistant">
        <Liste>
          <li>
            <strong>Pretraining</strong>: predicting the next token, on huge amounts of text. This is where
            the knowledge comes from.
          </li>
          <li>
            <strong>Fine-tuning</strong>: examples and ratings turn it into a model that follows instructions
            and thinks before it answers.
          </li>
          <li>
            <strong>Use</strong>: the model no longer learns. It only knows its training and what is in its{' '}
            <strong>context window</strong>.
          </li>
        </Liste>
        <P>
          That is why you usually bring in your own knowledge through the context rather than through
          training.
        </P>
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-sprachmodelle-uebung"
          {...examples['python-sprachmodelle-uebung']}
          task={
            <p>
              Write <Code>next_word</Code>: the function learns from a text which word follows with which
              probability.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'What does a language model predict in every step?',
            answers: [
              'The whole sentence',
              'Probabilities for the next token',
              'The right answer',
              'The intention of the user',
            ],
            correct: 1,
            explanation: 'One of them is drawn and appended, then it starts over.',
          },
          {
            question: 'What does a low temperature do?',
            answers: [
              'Answers get shorter',
              'The most likely token almost always wins',
              'The model computes more slowly',
              'Hallucinations are ruled out',
            ],
            correct: 1,
            explanation: 'Predictable does not mean true: even the most likely token can be wrong.',
          },
          {
            question: 'Two texts have embeddings with a cosine similarity of 0.95. What follows?',
            answers: [
              'They are equally long',
              'They probably mean something similar',
              'They contain the same words',
              'One is 95% true',
            ],
            correct: 1,
            explanation: 'The comparison is about meaning, not the choice of words.',
          },
        ]}
      />

      <Merke
        punkte={[
          'Language models predict what is likely to follow, token by token.',
          'Tokens are pieces of words, they determine length and cost.',
          'Likely is not true: hallucinations are part of how it works.',
          'Embeddings make meaning comparable, attention brings in the context.',
          'A finished model only knows its training and its context.',
        ]}
      />
    </>
  )
}
