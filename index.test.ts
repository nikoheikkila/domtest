import { Window } from 'happy-dom';
import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import * as dom from '@testing-library/dom';

describe('Happy DOM', () => {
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

  function renderHTML(html: string, wrapper = 'div'): HTMLElement {
    const container = document.createElement(wrapper) as unknown as HTMLElement;
    container.innerHTML = html;

    return container;
  }

  test('should render HTML content', () => {
    const html = '<p>Hello, Happy DOM!</p>';

    const container = renderHTML(html);

    expect(dom.getByText(container, 'Hello, Happy DOM!')).toBeDefined();
  });

  test('should locate a heading', () => {
    const html = '<h1>Heading 1</h1>';

    const container = renderHTML(html);

    const heading = dom.getByRole(container, 'heading', { name: 'Heading 1' });
    expect(heading).toBeDefined();
  });
});
