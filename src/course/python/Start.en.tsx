import { Abschnitt, Code, Hinweis, Liste, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Start.code'

/** CHAPTER 13.1 - Getting to know Python (English version) */
export function Start() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A Python program is a text file that runs from top to bottom. No braces around blocks, no
          semicolons, no <Code>main</Code> - the first line runs right away:
        </P>
        <TryIt mode="python" id="python-start-einstieg" {...examples['python-start-einstieg']} />
        <P>
          This is <strong>real Python</strong> (CPython, compiled to WebAssembly), right in your browser.
          Change something and run it again.
        </P>
      </Abschnitt>

      <Abschnitt titel="What Python is used for">
        <P>
          Python is the language of artificial intelligence. Not because it is fast - but because it is easy
          to read, and because the fast parts live in libraries like NumPy and PyTorch that do their work in
          C, C++ and on the graphics card. Python gives the orders, the library does the heavy lifting.
        </P>
        <Liste>
          <li>
            <strong>Data and AI</strong> - analysis, training models, talking to language models.
          </li>
          <li>
            <strong>Automation</strong> - small scripts that rename files or build reports.
          </li>
          <li>
            <strong>Web servers</strong> - with FastAPI or Django, comparable to Spring Boot.
          </li>
        </Liste>
        <P>
          This part has two halves: chapters 1 to 8 teach you the language, and from{' '}
          <Verweis id="python-numpy" /> on it goes step by step towards AI.
        </P>
      </Abschnitt>

      <Abschnitt titel="Indentation instead of braces">
        <P>
          What <Code>{'{ }'}</Code> does in other languages is done by <strong>indentation</strong> in Python.
          A line that ends with a colon opens a block. Everything below it that is indented by the same amount
          belongs to it:
        </P>
        <TryIt mode="python" id="python-start-einrueckung" {...examples['python-start-einrueckung']} />
        <P>
          Four spaces are the convention. Set the temperature to 20 and run it again: only the last line
          remains.
        </P>
        <Hinweis variante="warnung">
          Wrong indentation in Python is not a cosmetic flaw. It changes the program - or keeps it from
          starting at all with an <Code>IndentationError</Code>.
        </Hinweis>
        <P>If you come from JavaScript, these are the most visible differences:</P>
        <CodeBlock code={codeBloecke.vergleich} title="Python / JavaScript" />
      </Abschnitt>

      <Abschnitt titel="Reading error messages">
        <P>
          When a program stops with an error, Python shows a <strong>traceback</strong>: the path through the
          calls to the place where it happened. You read it <strong>from bottom to top</strong>:
        </P>
        <TryIt mode="python" id="python-start-fehler" {...examples['python-start-fehler']} />
        <Liste>
          <li>
            <strong>Last line</strong> - what happened? <Code>NameError</Code>, often with a suggestion.
          </li>
          <li>
            <strong>Above it</strong> - where? File, line and the marked spot.
          </li>
          <li>
            <strong>Further up</strong> - who called that code?
          </li>
        </Liste>
        <P>
          Note that “Start” was still printed. Python only checks names when it reaches the line. Only the
          spelling of the whole file (its syntax) is checked up front.
        </P>
      </Abschnitt>

      <Abschnitt titel="The style of the language">
        <P>
          In Python, code is read more often than it is written. The guiding principles are built into the
          language as a joke:
        </P>
        <TryIt mode="python" id="python-start-zen" {...examples['python-start-zen']} />
        <P>
          Part of this is the shared style guide <strong>PEP 8</strong>: names in <Code>snake_case</Code>,
          classes in <Code>PascalCase</Code>, four spaces. Tools such as Ruff take care of it automatically.
        </P>
      </Abschnitt>

      <Abschnitt titel="Python on your own machine">
        <P>
          You do not need to install anything for this course. If you want Python locally, download it from
          python.org, or use <Code>brew install python</Code> on macOS:
        </P>
        <CodeBlock code={codeBloecke.datei} title="Terminal" />
        <P>
          You do not install packages for the whole machine but per project, into a{' '}
          <strong>virtual environment</strong>. It serves the same purpose as <Code>node_modules</Code>: every
          project has its own versions.
        </P>
        <CodeBlock code={codeBloecke.umgebung} title="Terminal" />
        <Hinweis variante="tipp">
          Many projects use <Code>uv</Code> today. It creates the environment by itself and installs much
          faster: <Code>uv init</Code>, <Code>uv add numpy</Code>, <Code>uv run main.py</Code>.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-start-uebung"
          {...examples['python-start-uebung']}
          task={
            <p>
              Compute the price after the discount, store it in <Code>total</Code> and print it.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                How does Python know which lines belong to an <Code>if</Code>?
              </>
            ),
            answers: ['By the braces', 'By the indentation', 'By the word end', 'By the empty line after it'],
            correct: 1,
            explanation: 'The colon opens the block, the indentation decides what belongs to it.',
          },
          {
            question: 'Where in a traceback does it say what went wrong?',
            answers: ['In the first line', 'In the middle', 'In the last line', 'Only in a log file'],
            correct: 2,
            explanation: 'The bottom shows the kind and description of the error, the path to it is above.',
          },
          {
            question: 'What is a virtual environment for?',
            answers: [
              'It makes Python faster',
              'It keeps the packages of one project apart from others',
              'It protects against viruses',
              'It starts Python in the browser',
            ],
            correct: 1,
            explanation:
              'One project can need NumPy 1 and another NumPy 2 without getting in each other’s way.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            A Python program runs from top to bottom, without <Code>main</Code>, braces or semicolons.
          </>,
          'A colon opens a block, four spaces of indentation hold it together.',
          'Read tracebacks from bottom to top: first what, then where, then who called it.',
          'Packages belong in one virtual environment per project.',
        ]}
      />
    </>
  )
}
