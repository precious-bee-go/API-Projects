import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { analyse } from '../lib/crp';

describe('step 04: critical rendering path', () => {
  it('menu.html needs 2 files and 2 round trips', () => {
    const html = readFileSync('src/public/menu.html', 'utf-8');
    const report = analyse(new JSDOM(html).window.document);
    expect(report.files.length).toBe(2);
    expect(report.roundTrips).toBe(2);
  });

  it('ignores print stylesheets and module scripts', () => {
    const html = `<head>
      <link rel="stylesheet" href="a.css">
      <link rel="stylesheet" href="p.css" media="print">
      <script type="module" src="m.js"></script>
    </head>`;
    const report = analyse(new JSDOM(html).window.document, 'x.html');
    expect(report.files).toEqual(['x.html', 'a.css']);
  });

  it('a page with no blocking files costs 1 round trip', () => {
    const report = analyse(new JSDOM('<head></head>').window.document);
    expect(report.roundTrips).toBe(1);
  });
});