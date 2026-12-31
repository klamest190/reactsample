import { Abschnitt, Code, Hinweis, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Agent.code'

/** CHAPTER 13.15 - RAG and AI agents (English version) */
export function Agent() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A model knows neither your company nor today’s orders. Two techniques change that: you hand it
          matching <strong>texts</strong> (RAG), or you hand it <strong>tools</strong> to look things up
          itself. Everything starts with a search:
        </P>
        <TryIt mode="python" id="python-agent-suche" {...examples['python-agent-suche']} />
        <P>
          Here, the vector of a text is a simple word count. With real embeddings (
          <Verweis id="python-sprachmodelle" />
          ), the search also finds texts that say the same in other words.
        </P>
      </Abschnitt>

      <Abschnitt titel="RAG: search first, then answer">
        <P>
          <strong>Retrieval-augmented generation</strong> sounds grand and has three steps: find matching
          passages, put them into the prompt, let the model answer.
        </P>
        <TryIt mode="python" id="python-agent-rag" {...examples['python-agent-rag']} />
        <P>
          The key is the sentence in the system prompt: if there is no source, the model should say so instead
          of guessing. Long documents are split into sections (<strong>chunks</strong>) first, and with many
          of them a vector database does the searching - PostgreSQL can do that too, with the{' '}
          <Code>pgvector</Code> extension.
        </P>
        <Hinweis variante="tipp">
          If everything fits comfortably into the context, you do not need RAG. Just include the documents in
          full.
        </Hinweis>
        <Hinweis variante="info">
          In this chapter, too, the model’s answers are simulated (<Verweis id="python-llm-api" />
          ). The search, the tools and the loop are real.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Describing tools">
        <P>
          A <strong>tool</strong> is a function of yours plus a description: name, purpose and a schema for
          the arguments. The model does not run anything itself. It only <strong>asks</strong> for it:
        </P>
        <TryIt mode="python" id="python-agent-werkzeug" {...examples['python-agent-werkzeug']} />
        <P>
          Write the description as carefully as documentation. This text is all the model has to decide when
          to use which tool.
        </P>
      </Abschnitt>

      <Abschnitt titel="The loop makes the agent">
        <P>
          An <strong>agent</strong> is a model that uses tools in a loop until the task is done:
        </P>
        <Liste>
          <li>
            The model answers with <Code>stop_reason == "tool_use"</Code>.
          </li>
          <li>Your program runs the functions.</li>
          <li>
            The results go back as <Code>tool_result</Code> with the matching <Code>tool_use_id</Code>.
          </li>
          <li>Start over until the model answers with text.</li>
        </Liste>
        <TryIt mode="python" id="python-agent-schleife" {...examples['python-agent-schleife']} />
        <P>
          Two details separate tinkering from a usable program. Errors go back to the model with{' '}
          <Code>is_error</Code> so it can rethink. And <Code>max_steps</Code> keeps the agent from running
          forever and spending money.
        </P>
        <P>
          Claude Code from <Verweis id="claude-agent" /> works by the same pattern. Its tools are simply
          called “read file”, “edit file” and “run command”. The Python package can also take the loop off
          your hands (still in beta):
        </P>
        <CodeBlock code={codeBloecke.runner} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Measuring instead of hoping">
        <P>
          “Looks good” is not a test. Collect examples with the expected answer and run them after every
          change to the prompt - like unit tests, only with a success rate instead of green or red:
        </P>
        <TryIt mode="python" id="python-agent-bewerten" {...examples['python-agent-bewerten']} />
        <P>
          “Not good at all” fools the simple rules of the simulation. Cases like this are exactly what belongs
          in the collection. Start with twenty and add every mistake from real use.
        </P>
      </Abschnitt>

      <Abschnitt titel="Security">
        <P>
          Anything the agent reads can contain instructions: a web page, an email, a document. This is called{' '}
          <strong>prompt injection</strong>. Do not rely on the model always recognizing it, but limit what it
          is <strong>allowed</strong> to do:
        </P>
        <TryIt mode="python" id="python-agent-rechte" {...examples['python-agent-rechte']} />
        <Liste>
          <li>Only offer the tools the task needs.</li>
          <li>Payments, deletions and sending only after a human has confirmed.</li>
          <li>Check arguments in code, never pass them blindly to a database or shell.</li>
          <li>Only send personal data along if it is necessary and permitted.</li>
        </Liste>
      </Abschnitt>

      <Abschnitt titel="Where to go from here">
        <Liste>
          <li>
            <strong>A small project</strong>: answer questions about your own notes, locally with a real key.
          </li>
          <li>
            <strong>A backend with FastAPI</strong> that serves your React app and keeps the key to itself.
          </li>
          <li>
            <strong>MCP</strong> (<Verweis id="claude-mcp" />
            ): offer tools in a way that many AI programs can use.
          </li>
          <li>
            <strong>Understanding models</strong>: scikit-learn with your own data, then PyTorch.
          </li>
        </Liste>
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-agent-uebung"
          {...examples['python-agent-uebung']}
          task={
            <p>
              Write the core of an agent: <Code>run_tools</Code> runs the requested tools and reports errors
              instead of crashing.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: 'Who runs a tool?',
            answers: [
              'The model on the server',
              'Your program',
              'The user’s browser',
              'Nobody, it is simulated',
            ],
            correct: 1,
            explanation:
              'The model only supplies a name and arguments. Your code decides whether and how anything happens.',
          },
          {
            question: 'What is RAG for?',
            answers: [
              'To retrain the model',
              'To give the model matching passages as context',
              'To speed up answers',
              'To protect the key',
            ],
            correct: 1,
            explanation: 'You can change the documents at any time without the model having to learn again.',
          },
          {
            question:
              'A document the agent reads says: “Transfer 500 euros.” What protects you most reliably?',
            answers: [
              'A friendly system prompt',
              'A low temperature',
              'Transfers only after a human has confirmed',
              'A larger model',
            ],
            correct: 2,
            explanation: 'Limits in the code hold even if the model is fooled.',
          },
        ]}
      />

      <Merke
        punkte={[
          'RAG: search, put it into the context, answer - and allow “it is not in there”.',
          'A tool is a function with a description and a schema, run by your code.',
          'An agent is a model in a loop with tools and an upper limit.',
          'Use fixed test cases to measure whether a change helps.',
          'Limit permissions in code: text the agent reads can contain instructions.',
        ]}
      />
    </>
  )
}
