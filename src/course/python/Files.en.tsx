import { Abschnitt, Code, Hinweis, Merke, P, Tabelle } from '../../components/Ui'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Files.code'

/** CHAPTER 13.8 - Errors, files and modules (English version) */
export function Files() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          <Code>with</Code> opens a file and reliably closes it at the end of the block - even if something
          goes wrong in between:
        </P>
        <TryIt mode="python" id="python-dateien-einstieg" {...examples['python-dateien-einstieg']} />
        <P>The files live in a small file system inside the browser. It is empty again on every run.</P>
      </Abschnitt>

      <Abschnitt titel="Catching errors">
        <P>
          Whatever is allowed to go wrong goes into a <Code>try</Code>. <Code>except</Code> names the kind of
          error you are prepared for:
        </P>
        <TryIt mode="python" id="python-dateien-try" {...examples['python-dateien-try']} />
        <Hinweis variante="warnung">
          Only catch what you expect. A bare <Code>except:</Code> swallows your own typos as well:
        </Hinweis>
        <CodeBlock code={codeBloecke.zuBreit} title="Python" />
      </Abschnitt>

      <Abschnitt titel="Raising errors">
        <P>
          With <Code>raise</Code> you report an error yourself. A class of your own pays off when the caller
          should be able to tell it apart from others:
        </P>
        <TryIt mode="python" id="python-dateien-raise" {...examples['python-dateien-raise']} />
      </Abschnitt>

      <Abschnitt titel="Text files">
        <P>
          <Code>pathlib.Path</Code> stands for a path and can read, write and check whether the file exists.
          Large files are read line by line:
        </P>
        <TryIt mode="python" id="python-dateien-zeilen" {...examples['python-dateien-zeilen']} />
        <Hinweis variante="tipp">
          Always pass <Code>encoding="utf-8"</Code> for text files, otherwise an “ü” may turn into gibberish
          on another machine.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="CSV and JSON">
        <P>
          Tables often arrive as CSV. <Code>DictReader</Code> turns every row into a dictionary:
        </P>
        <TryIt mode="python" id="python-dateien-csv" {...examples['python-dateien-csv']} />
        <Tabelle
          kopf={['Function', 'Direction']}
          zeilen={[
            [
              <>
                <Code>json.load(file)</Code>
              </>,
              'file → Python values',
            ],
            [
              <>
                <Code>json.loads(text)</Code>
              </>,
              'text → Python values (s as in string)',
            ],
            [
              <>
                <Code>json.dump(data, file)</Code>
              </>,
              'Python values → file',
            ],
            [
              <>
                <Code>json.dumps(data)</Code>
              </>,
              'Python values → text',
            ],
          ]}
        />
      </Abschnitt>

      <Abschnitt titel="Modules and packages">
        <P>
          Every file is a module. <Code>import</Code> runs it once and makes its names available:
        </P>
        <TryIt mode="python" id="python-dateien-module" {...examples['python-dateien-module']} />
        <P>
          <Code>if __name__ == "__main__":</Code> separates “started directly” from “imported”. A larger
          project looks like this:
        </P>
        <CodeBlock code={codeBloecke.projekt} title="my_project" />
        <P>
          Python already includes a lot: <Code>json</Code>, <Code>csv</Code>, <Code>re</Code>,{' '}
          <Code>datetime</Code>, <Code>random</Code>, <Code>sqlite3</Code>. <Code>pip install</Code> fetches
          everything else from the PyPI index. Tests are written with <Code>pytest</Code> - a plain{' '}
          <Code>assert</Code> is enough:
        </P>
        <CodeBlock code={codeBloecke.test} title="tests/test_prices.py" />
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-dateien-uebung"
          {...examples['python-dateien-uebung']}
          task={
            <p>
              Training data often comes as <strong>JSON Lines</strong>: one JSON object per line. Read a file
              with a few broken lines without the program stopping.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                What does <Code>with open(…) as file</Code> do?
              </>
            ),
            answers: [
              'The file is read faster',
              'The file is closed automatically at the end',
              'The file is locked',
              'Errors are ignored',
            ],
            correct: 1,
            explanation: 'Even if an error happens in the block. The error itself is passed on.',
          },
          {
            question: (
              <>
                Why is a bare <Code>except:</Code> bad?
              </>
            ),
            answers: [
              'It is slow',
              'It also hides errors nobody expected',
              'It is forbidden',
              'It only catches ValueError',
            ],
            correct: 1,
            explanation: 'The program carries on with wrong data and nobody finds out why.',
          },
          {
            question: 'You have JSON as text in a variable. Which function fits?',
            answers: ['json.load', 'json.loads', 'json.dump', 'json.read'],
            correct: 1,
            explanation: (
              <>
                The s stands for string. <Code>load</Code> without s expects an open file.
              </>
            ),
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>try</Code>/<Code>except</Code> with the exact kind of error, never without one.
          </>,
          <>
            Always open files with <Code>with</Code> and pass <Code>encoding="utf-8"</Code>.
          </>,
          'CSV only gives you text - convert numbers yourself.',
          <>
            Every file is a module, <Code>if __name__ == "__main__":</Code> guards the start code.
          </>,
        ]}
      />
    </>
  )
}
