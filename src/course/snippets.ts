import type { HighlightMode } from '../learning/highlight'

/**
 * A few lines of code per course with what they print - the code window on the start page and on
 * the course pages. Short on purpose (at most ten lines, about 52 characters wide): it shows what
 * writing code in this course looks like, the lessons do the teaching.
 */
export type Snippet = { file: string; code: string; highlight?: HighlightMode; output: string }

export const SNIPPETS: Record<string, Snippet> = {
  javascript: {
    file: 'total.js',
    code: `const prices = [19.9, 5, 12.5]

const total = prices.reduce((sum, price) => {
  return sum + price
}, 0)

console.log(\`Total: \${total.toFixed(2)} €\`)`,
    output: 'Total: 37.40 €',
  },
  typescript: {
    file: 'order.ts',
    code: `type Order = {
  id: number
  status: 'open' | 'paid'
}

const order: Order = { id: 7, status: 'shipped' }`,
    output: `Type '"shipped"' is not assignable to type '"open" | "paid"'.`,
  },
  react: {
    file: 'Counter.jsx',
    code: `function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  )
}`,
    output: 'Clicked 0 times',
  },
  hooks: {
    file: 'useTitle.js',
    code: `function useTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}

function Inbox({ mails }) {
  useTitle(\`\${mails.length} new mails\`)
}`,
    output: 'document.title: "3 new mails"',
  },
  praxis: {
    file: 'TodoApp.test.jsx',
    code: `test('adds a todo', async () => {
  render(<TodoApp />)

  await user.type(screen.getByRole('textbox'), 'Milk')
  await user.click(screen.getByText('Add'))

  expect(screen.getByText('Milk')).toBeVisible()
})`,
    output: '1 passed: adds a todo',
  },
  projekt: {
    file: 'todos.js',
    code: `function addTodo(todos, text) {
  const id = todos.length + 1
  return [...todos, { id, text, done: false }]
}

console.log(addTodo([], 'Buy milk'))`,
    output: "[{ id: 1, text: 'Buy milk', done: false }]",
  },
  java: {
    file: 'Main.java',
    code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        var names = List.of("Ada", "Grace");
        names.forEach(System.out::println);
    }
}`,
    output: 'Ada\nGrace',
  },
  backend: {
    file: 'TodoController.java',
    code: `@RestController
class TodoController {

    @GetMapping("/todos/{id}")
    Todo byId(@PathVariable long id) {
        return service.find(id);
    }
}`,
    output: 'GET /todos/1: 200 OK\n{"id":1,"title":"Buy milk"}',
  },
  sql: {
    file: 'customers.sql',
    code: `SELECT name, city
FROM customers
WHERE country = 'UK'
  AND city IS NOT NULL
ORDER BY name;`,
    highlight: 'sql',
    output: 'Ada Lovelace    | London\nAlan Turing     | Manchester\nCharles Babbage | London',
  },
  'api-projekt': {
    file: 'compose.yaml',
    code: `services:
  api:
    build: ./api
    ports: ["8080:8080"]
    depends_on: [db]
  db:
    image: postgres:18`,
    highlight: 'config',
    output: 'Container db-1   Started\nContainer api-1  Started',
  },
  claude: {
    file: 'Terminal',
    code: `$ claude
> The test in todos.test.ts fails.
> Find out why and fix the cause,
> not the test.`,
    highlight: 'config',
    output: 'Read(src/todos.ts)\nUpdate(src/todos.ts)\nBash(npm test)',
  },
  'claude-advanced': {
    file: '.claude/settings.json',
    code: `{
  "permissions": {
    "allow": ["Bash(npm test)"],
    "deny": ["Read(./.env)"]
  }
}`,
    output: 'npm test runs without asking, .env stays closed',
  },
  python: {
    file: 'fit.py',
    code: `import numpy as np

hours = np.array([1, 2, 3, 4])
points = np.array([12, 21, 29, 42])

w = (hours @ points) / (hours @ hours)
print(f"points = {w:.1f} * hours")`,
    highlight: 'python',
    output: 'points = 10.3 * hours',
  },
}
