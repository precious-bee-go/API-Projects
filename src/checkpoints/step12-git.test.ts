import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const rules = readFileSync('.gitignore', 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

describe('step 12: git', () => {
  it('installed and generated folders stay out of Git', () => {
    expect(rules).toContain('node_modules');
    expect(rules).toContain('dist');
  });

  it('the sources, the data and the lock file are not ignored', () => {
    for (const path of ['src', 'public', 'package-lock.json', 'scripts']) {
      expect(rules).not.toContain(path);
    }
  });
});