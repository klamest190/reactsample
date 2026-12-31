import { Abschnitt, Code, Hinweis, Liste, Merke, P, Tabelle } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './LlmApi.code'

/** CHAPTER 13.14 - Using a language model via API (English version) */
export function LlmApi() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          You do not train a large model yourself, you <strong>ask</strong> it over the network. With
          Anthropic’s Python package that takes a few lines:
        </P>
        <TryIt mode="python" id="python-llm-api-einstieg" {...examples['python-llm-api-einstieg']} />
        <Hinweis variante="warnung">
          <strong>No real model answers here.</strong> The course has neither a key nor network access. The{' '}
          <Code>anthropic</Code> package is a replica: calls and responses are built like the original, the
          texts come from simple rules. On your machine the code runs with the real package - the answers
          there will be different and far better.
        </Hinweis>
        <P>For real requests you need a key from the Claude Console:</P>
        <CodeBlock code={codeBloecke.einrichten} title="Terminal" />
        <Hinweis variante="warnung">
          The key is like a password with a credit card attached. It belongs in an environment variable, never
          in the code, never in Git and never in a web page. That is why a React app calls your backend, and
          only the backend talks to the API.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Request and response">
        <Liste>
          <li>
            <Code>model</Code> - which model answers. Large ones are more capable, small ones faster and
            cheaper.
          </li>
          <li>
            <Code>max_tokens</Code> - the upper limit for the answer.
          </li>
          <li>
            <Code>messages</Code> - the conversation as a list, every message with a <Code>role</Code> and{' '}
            <Code>content</Code>.
          </li>
        </Liste>
        <P>
          The answer is a list of <strong>blocks</strong>, not simply a text. A <Code>thinking</Code> block
          may come before the text, because the model thinks first. So always look for the block of type{' '}
          <Code>text</Code>:
        </P>
        <TryIt mode="python" id="python-llm-api-antwort" {...examples['python-llm-api-antwort']} />
        <P>
          Check <Code>stop_reason</Code>: <Code>end_turn</Code> means finished, <Code>max_tokens</Code> means
          cut off. Thinking counts towards this limit too. If you set it as low as this with a real model, you
          may get no text back at all.
        </P>
      </Abschnitt>

      <Abschnitt titel="The system prompt">
        <P>
          With <Code>system</Code> you define who the model is and how it should answer. It applies to the
          whole conversation:
        </P>
        <TryIt mode="python" id="python-llm-api-system" {...examples['python-llm-api-system']} />
      </Abschnitt>

      <Abschnitt titel="The model has no memory">
        <P>
          Every request starts from zero. A chat only “remembers” because the program sends the whole history
          along every time:
        </P>
        <TryIt mode="python" id="python-llm-api-verlauf" {...examples['python-llm-api-verlauf']} />
        <P>
          Append the answer as the complete list <Code>response.content</Code>, not just its text. That way
          thinking and tool blocks are kept as well.
        </P>
      </Abschnitt>

      <Abschnitt titel="What does it cost?">
        <P>
          You are billed for tokens, separately for input and output. Because the history goes along every
          time, the input of a long conversation grows faster than you would think:
        </P>
        <TryIt mode="python" id="python-llm-api-kosten" {...examples['python-llm-api-kosten']} />
        <P>
          Prices change, so look them up on platform.claude.com before you calculate.{' '}
          <Code>client.messages.count_tokens(…)</Code> tells you how many tokens a text has.{' '}
          <strong>Prompt caching</strong> makes repeated input cheaper.
        </P>
      </Abschnitt>

      <Abschnitt titel="Writing good instructions">
        <P>
          Describe the task so that a new colleague could do it without asking back: the goal, the form of the
          answer, the allowed values. Separate your instruction clearly from the data, for example with tags
          such as <Code>{'<review>'}</Code>:
        </P>
        <TryIt mode="python" id="python-llm-api-prompt" {...examples['python-llm-api-prompt']} />
        <Hinweis variante="tipp">
          If a prompt does not work, one of these usually helps: add one to three examples, give the reason
          for a rule, or split the task into steps.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Answers as data">
        <P>
          If a program is to carry on with the answer, you need JSON rather than prose. A{' '}
          <strong>schema</strong> defines which fields there are. The answer sticks to it:
        </P>
        <TryIt mode="python" id="python-llm-api-schema" {...examples['python-llm-api-schema']} />
        <P>
          The schema guarantees the form, not the content. You still have to check whether the name is right.
        </P>
      </Abschnitt>

      <Abschnitt titel="When something goes wrong">
        <TryIt mode="python" id="python-llm-api-fehler" {...examples['python-llm-api-fehler']} />
        <Tabelle
          kopf={['Status', 'Meaning', 'What to do']}
          zeilen={[
            ['400', 'Invalid request', 'Fix the code'],
            ['401', 'Key missing or wrong', 'Check the environment variable'],
            ['429', 'Too many requests', 'Wait and try again'],
            ['500, 529', 'Fault or overload at the provider', 'Wait and try again'],
          ]}
        />
        <P>
          The package retries requests a few times by itself on 429 and server errors. A{' '}
          <Code>stop_reason</Code> of <Code>refusal</Code> means that the model declined to answer.
        </P>
        <P>
          Long answers are shown while they are being written (<strong>streaming</strong>):
        </P>
        <CodeBlock code={codeBloecke.streaming} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-llm-api-uebung"
          {...examples['python-llm-api-uebung']}
          task={
            <p>
              Build a class <Code>Chat</Code> that keeps the history and counts the tokens.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Why does the model no longer know your name in the second request?',
            answers: [
              'max_tokens was too small',
              'Every request stands alone, the history was not sent along',
              'Names are deleted for privacy reasons',
              'The model was overloaded',
            ],
            correct: 1,
            explanation: 'Your program is responsible for the memory.',
          },
          {
            question: (
              <>
                <Code>stop_reason</Code> is <Code>max_tokens</Code>. What does that mean?
              </>
            ),
            answers: [
              'The answer is complete',
              'The answer was cut off at the limit',
              'Your credit is used up',
              'The question was too long',
            ],
            correct: 1,
            explanation: 'Raise the limit or ask for a shorter answer.',
          },
          {
            question: 'Where does the API key of a web app belong?',
            answers: [
              'In the React code',
              'In an environment variable on the server',
              'In localStorage',
              'In the Git repository',
            ],
            correct: 1,
            explanation: 'Anyone can read whatever ends up in the browser.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            A request consists of <Code>model</Code>, <Code>max_tokens</Code> and <Code>messages</Code>, often
            plus <Code>system</Code>.
          </>,
          <>
            Look for the block of type <Code>text</Code> in <Code>response.content</Code> and check{' '}
            <Code>stop_reason</Code>.
          </>,
          'No memory: the history goes along every time - and costs every time.',
          'Request JSON with a schema for programs, but still check the content.',
          'Keys only in environment variables on the server.',
        ]}
      />
    </>
  )
}
