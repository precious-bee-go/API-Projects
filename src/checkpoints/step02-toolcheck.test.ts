import { describe, it, expect } from 'vitest';
import * as money from '../lib/money';
import * as menu from '../lib/menu';

describe('step 02: lib files', () => {
  it('money.ts exports something', () => {
    expect(Object.keys(money).length).toBeGreaterThan(0);
  });

  it('menu.ts exports something', () => {
    expect(Object.keys(menu).length).toBeGreaterThan(0);
  });
});