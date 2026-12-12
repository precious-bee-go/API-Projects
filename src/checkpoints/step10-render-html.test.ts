import { describe, it, expect } from 'vitest';
import * as renderHtml from '../menu/render-html';
import { escapeHtml } from '../menu/render-html';
import { sampleMenu } from './sample-menu';

// Change this to the name of your main exported render function
const RENDER_NAME = 'renderMenuPage';

describe('step 10: render on the server', () => {
  it('escapeHtml turns markup characters into text', () => {
    expect(escapeHtml('<script>')).toBe('&lt;script&gt;');
    expect(escapeHtml('Tom & Jerry')).toBe('Tom &amp; Jerry');
    expect(escapeHtml('say "hi"')).toBe('say &quot;hi&quot;');
    expect(escapeHtml("l'eau")).toBe('l&#39;eau');
  });

  it('escapeHtml leaves plain text alone', () => {
    expect(escapeHtml('Ndolè plantain')).toBe('Ndolè plantain');
  });

  it('data becomes text, never markup', () => {
    const render = (renderHtml as Record<string, unknown>)[RENDER_NAME] as (
      menu: typeof sampleMenu,
    ) => string;

    const evil = {
      ...sampleMenu,
      items: [{ ...sampleMenu.items[0], name: '<img src=x onerror=alert(1)>' }],
    };
    const html = render(evil);

    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;img');
  });
});