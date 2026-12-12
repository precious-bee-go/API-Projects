import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));

describe('step 01: toolchain', () => {
  it('the project is an ES module package', () => {
    expect(pkg.type).toBe('module');
  });

  it('the everyday scripts exist', () => {
    expect(pkg.scripts.dev).toBeDefined();
    expect(pkg.scripts.build).toBeDefined();
    expect(pkg.scripts.test).toBeDefined();
  });

  it('every tool version is pinned exactly', () => {
    const all = { ...pkg.dependencies, ...pkg.devDependencies };
    for (const version of Object.values(all)) {
      expect(String(version)).toMatch(/^\d/);
    }
  });
});