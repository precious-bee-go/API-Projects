// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import type { VendorMenu } from '../lib/menu';
import { renderMenuPage } from '../menu/render-html';
import { renderMenu } from '../menu/render-dom';

const parse = (html: string) =>
  new DOMParser().parseFromString(html, 'text/html');

const count = (doc: Document) => ({
  meals: doc.querySelectorAll('li').length,
  scripts: doc.querySelectorAll('script').length,
});

const names = (doc: Document) =>
  [...doc.querySelectorAll('li')].map(
    (li) => li.querySelector('span')?.textContent,
  );

const menu = JSON.parse(
  readFileSync('public/data/chez-maman-suzanne.json', 'utf8'),
) as VendorMenu;

const mpa = parse(readFileSync('src/public/menu.html', 'utf8'));
const spa = parse(readFileSync('index.html', 'utf8'));
const ssr = parse(renderMenuPage(menu));

describe('step 11: compare the three architectures', () => {
  it('only the SPA needs JavaScript before the meals appear', () => {
    const m = count(mpa);
    const s = count(spa);
    const r = count(ssr);
    console.log(`MPA: ${m.meals} meals in the HTML, ${m.scripts} script(s)`);
    console.log(`SPA: ${s.meals} meals in the HTML, ${s.scripts} script(s)`);
    console.log(`SSR: ${r.meals} meals in the HTML, ${r.scripts} script(s)`);

    expect(m).toEqual({ meals: 4, scripts: 0 });
    expect(s).toEqual({ meals: 0, scripts: 1 });
    expect(r).toEqual({ meals: 4, scripts: 0 });
  });

  describe('after its script runs', () => {
    beforeEach(() => {
      document.body.innerHTML = '<div id="app"></div>';
    });

    it('the SPA shows the same four meals', () => {
      const root = document.querySelector<HTMLElement>('#app')!;
      renderMenu(root, menu);
      expect(root.querySelectorAll('li').length).toBe(4);
      expect(names(document)).toEqual(names(mpa));
    });
  });
});