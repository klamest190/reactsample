import { Abschnitt, Code, Hinweis, Merke, P } from '../../components/Ui'
import { Verweis } from '../../components/ChapterLink'
import { CodeBlock } from '../../learning/CodeBlock'
import { Quiz } from '../../learning/Quiz'
import { TryIt } from '../../learning/TryIt'
import { codeBloecke, examples } from './Classes.code'

/** CHAPTER 13.7 - Classes and dataclasses (English version) */
export function Classes() {
  return (
    <>
      <Abschnitt titel="At a glance">
        <P>
          A class bundles data with the functions that work on it. <Code>__init__</Code> sets up every new
          object:
        </P>
        <TryIt mode="python" id="python-klassen-einstieg" {...examples['python-klassen-einstieg']} />
        <P>
          You create an object by calling the class, there is no <Code>new</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="What self means">
        <P>
          <Code>self</Code> is the object the method was called on - like <Code>this</Code> in Java. In Python
          it is spelled out as the first parameter, and Python fills it in for the call:
        </P>
        <TryIt mode="python" id="python-klassen-self" {...examples['python-klassen-self']} />
        <Hinweis variante="warnung">
          If <Code>self</Code> is missing in the definition, the message is “takes 0 positional arguments but
          1 was given”. That one argument is the object itself.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Special methods">
        <P>
          Methods with double underscores hook into the language. If an object has <Code>__len__</Code>, it
          works with <Code>len()</Code>, if it has <Code>__getitem__</Code>, it works with square brackets:
        </P>
        <TryIt mode="python" id="python-klassen-dunder" {...examples['python-klassen-dunder']} />
        <P>
          This is no toy: a dataset in PyTorch is exactly such a class with <Code>__len__</Code> and{' '}
          <Code>__getitem__</Code>.
        </P>
      </Abschnitt>

      <Abschnitt titel="Dataclasses: classes for data">
        <P>
          Often a class should just hold values together. <Code>@dataclass</Code> writes <Code>__init__</Code>
          , the output and the comparison for you - similar to <Code>record</Code> in Java:
        </P>
        <TryIt mode="python" id="python-klassen-dataclass" {...examples['python-klassen-dataclass']} />
        <P>
          The <Code>@</Code> in front marks a <strong>decorator</strong>: a function that takes a class or
          function and returns an extended version. Because of the trap from{' '}
          <Verweis id="python-funktionen" />, lists need <Code>field(default_factory=list)</Code> here.
        </P>
      </Abschnitt>

      <Abschnitt titel="Inheritance">
        <P>
          A class can build on another one. That way several models share the same report and differ only in{' '}
          <Code>predict</Code>:
        </P>
        <TryIt mode="python" id="python-klassen-vererbung" {...examples['python-klassen-vererbung']} />
      </Abschnitt>

      <Abschnitt titel="Private and computed">
        <P>
          There is no <Code>private</Code>. A leading underscore (<Code>self._cache</Code>) says “please do
          not touch from outside”. With <Code>@property</Code>, computed values can be read like an attribute:
        </P>
        <CodeBlock code={codeBloecke.property} title="Python" />
        <Hinweis variante="tipp">
          Not everything needs a class. As long as functions and dictionaries are enough, stick with them. A
          class pays off when several functions keep passing the same state around.
        </Hinweis>
      </Abschnitt>

      <Abschnitt titel="Exercise">
        <TryIt
          mode="python"
          id="python-klassen-uebung"
          {...examples['python-klassen-uebung']}
          task={
            <p>
              Language models do not calculate with words but with numbers. Build a small{' '}
              <Code>Tokenizer</Code> that translates between the two.
            </p>
          }
        />
      </Abschnitt>

      <Quiz
        questions={[
          {
            question: (
              <>
                What is <Code>self</Code>?
              </>
            ),
            answers: [
              'The class',
              'The object the method was called on',
              'A keyword for private values',
              'The parent object',
            ],
            correct: 1,
            explanation: 'Python passes it automatically as the first argument.',
          },
          {
            question: (
              <>
                What does <Code>@dataclass</Code> write for you?
              </>
            ),
            answers: [
              'Only comments',
              <>
                <Code>__init__</Code>, <Code>__repr__</Code> and the comparison
              </>,
              'A database table',
              'Tests',
            ],
            correct: 1,
            explanation: 'The usual boilerplate is generated from the fields with type hints.',
          },
          {
            question: (
              <>
                Which method makes <Code>len(data)</Code> work?
              </>
            ),
            answers: [
              <>
                <Code>length()</Code>
              </>,
              <>
                <Code>size</Code>
              </>,
              <>
                <Code>__len__</Code>
              </>,
              <>
                <Code>__count__</Code>
              </>,
            ],
            correct: 2,
            explanation: 'Built-in functions call the matching method with double underscores.',
          },
        ]}
      />

      <Merke
        punkte={[
          <>
            <Code>class Name:</Code> with <Code>__init__(self, …)</Code>, objects are created without{' '}
            <Code>new</Code>.
          </>,
          <>
            <Code>self</Code> is the object and comes first in every method’s parameters.
          </>,
          <>
            <Code>__repr__</Code>, <Code>__len__</Code> and <Code>__getitem__</Code> make your own objects
            behave like built-in ones.
          </>,
          <>
            <Code>@dataclass</Code> for classes that mainly hold data.
          </>,
        ]}
      />
    </>
  )
}
