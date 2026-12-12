// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { busy, inChunks, clickDelay } from '../lab/long-task';

describe('step 06: long task', () => {
  it('busy keeps the main thread occupied', () => {
    const start = performance.now();
    busy(50);
    expect(performance.now() - start).toBeGreaterThanOrEqual(45);
  });

  it('a click waits for one long task to finish', async () => {
    const delay = await clickDelay(() => busy(100));
    expect(delay).toBeGreaterThanOrEqual(90);
  });

  it('a click runs between chunks of 10 ms', async () => {
    let work: Promise<void> | undefined;
    const delay = await clickDelay(() => {
      work = inChunks(100, 10);
    });
    await work;
    expect(delay).toBeLessThan(50);
  });
});