# domtest

A TypeScript demo project showing how to test HTML DOM **without a browser** using [Happy DOM](https://github.com/capricorn86/happy-dom) and [@testing-library/dom](https://testing-library.com/docs/dom-testing-library/intro).

## Prerequisites

- Node.js 20+

## Installation

```sh
npm install
```

## Running Tests

```sh
npm test
```

## How It Works

Instead of spinning up a real browser or using jsdom, this project uses **Happy DOM** — a lightweight DOM implementation that runs entirely in Node.js.

Each test suite creates a `Window` instance from Happy DOM, which provides `document` and other browser globals. HTML is rendered into a container element and queried using `@testing-library/dom`'s accessible queries (`getByText`, `getByRole`, etc.).

```ts
import { Window } from 'happy-dom';

const window = new Window();
const document = window.document;

const container = document.createElement('div');
container.innerHTML = '<h1>Hello</h1>';
```

This approach is fast, dependency-light, and avoids the overhead of a full browser environment while still testing real DOM behaviour.

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Vitest](https://vitest.dev) | Test runner |
| [Happy DOM](https://github.com/capricorn86/happy-dom) | Lightweight DOM implementation for Node.js |
| [@testing-library/dom](https://testing-library.com/docs/dom-testing-library/intro) | Accessible DOM query utilities |
| [TypeScript](https://www.typescriptlang.org) | Type safety |

## License

ISC
