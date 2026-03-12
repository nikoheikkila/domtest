## Project

TypeScript demo project showing how to test HTML DOM without a browser, using Happy DOM as the DOM implementation and @testing-library/dom for accessible queries. Published at <https://github.com/nikoheikkila/domtest>.

## Tech Stack

- **Vitest** (v4.x) — test runner
- **Happy DOM** (v20.x) — lightweight DOM implementation for Node.js, no browser required
- **@testing-library/dom** (v10.x) — DOM query utilities (`getByText`, `getByRole`, etc.)
- **TypeScript** (v5.x)
- **tsx** — TypeScript execution runtime (used implicitly by Vitest)

## Running Tests

```sh
npm test   # runs: vitest run
```

## Project Structure

| File | Purpose |
|------|---------|
| `index.test.ts` | All tests live here; demonstrates `getByText` and `getByRole` queries |
| `vitest.config.ts` | Vitest config — uses `environment: 'node'` (Happy DOM is set up manually in tests) |
| `package.json` | `"test": "vitest run"`, `"type": "commonjs"` |

## Testing Pattern

Happy DOM is set up and torn down manually in `beforeAll`/`afterAll`:

```ts
import { Window } from 'happy-dom';

let window: Window;
let document: Window['document'];

beforeAll(() => {
  window = new Window();
  document = window.document;
});

afterAll(async () => {
  await window.happyDOM.abort();
  window.close();
});
```

HTML is rendered via a helper that creates a container element and sets `innerHTML`:

```ts
function renderHTML(html: string, wrapper = 'div'): HTMLElement {
  const container = document.createElement(wrapper) as unknown as HTMLElement;
  container.innerHTML = html;
  return container;
}
```

The `as unknown as HTMLElement` cast is needed because Happy DOM's types differ slightly from the native lib DOM types.

## Key Notes

- Vitest environment is `node`, **not** `happy-dom` — Happy DOM is instantiated manually rather than injected globally. This is intentional to keep setup explicit.
- `window.happyDOM.abort()` must be awaited in teardown to cleanly cancel any pending async operations.
- The project uses `"type": "commonjs"` in package.json even though the source is TypeScript — Vitest handles the transpilation.
