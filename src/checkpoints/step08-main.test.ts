// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { sampleMenu } from './sample-menu';

beforeEach(() => {
  vi.resetModules();
  document.body.innerHTML = '<div id="app">Loading the menu...</div>';
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('step 08: main.ts', () => {
  it('main.ts fetches the JSON, then renders the menu', async () => {
    vi.stubGlobal(
      'fetch',
      async () =>
        new Response(JSON.stringify(sampleMenu), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
    );

    await import('../main');

    await vi.waitFor(() => {
      expect(document.querySelector('h1')?.textContent).toBe(
        'Chez Maman Suzanne',
      );
    });
    expect(document.querySelectorAll('li').length).toBe(4);
  });

  it('a failed fetch leaves a readable message, not a blank page', async () => {
    vi.stubGlobal(
      'fetch',
      async () => new Response('boom', { status: 500 }),
    );

    await import('../main');

    await vi.waitFor(() => {
      expect(document.querySelector('#app')?.textContent).toContain(
        'Sorry, the menu did not load',
      );
    });
    expect(document.querySelector('#app')?.textContent).toContain('500');
  });
});