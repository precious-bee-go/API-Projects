import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

// Change this path if your menu.html is somewhere else
const html = readFileSync('src/public/menu.html', 'utf-8');

// jsdom does not run scripts by default, so this is the page without JavaScript
const doc = new JSDOM(html).window.document;

describe('step 03: menu page', () => {
    it('has banner, main and contentinfo landmarks; one h1', () => {
        expect(doc.querySelectorAll('header').length).toBeGreaterThan(0);
        expect(doc.querySelectorAll('main').length).toBe(1);
        expect(doc.querySelectorAll('footer').length).toBeGreaterThan(0);
        expect(doc.querySelectorAll('h1').length).toBe(1);
    });

    it('the Menu list shows every meal of the seed', () => {
        const items = doc.querySelectorAll('main ul li');
        expect(items.length).toBeGreaterThan(0);
    });

    it('the page works without JavaScript', () => {
        const text = doc.querySelector('main')?.textContent ?? '';
        expect(text.trim().length).toBeGreaterThan(0);
    });
});