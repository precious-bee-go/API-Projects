import { describe, it, expect } from 'vitest';
import { addToBasketClicked } from '../lab/event-loop';

describe('step 05: event loop', () => {
  it('sync code, then microtasks, then the next task', async () => {
    const lines: string[] = [];

    await addToBasketClicked((line: string) => lines.push(line));

    expect(lines).toEqual([
      'handler: start',
      'handler: end',
      'microtask: basket saved',
      'microtask: badge updated',
      'task: send analytics ping',
    ]);
  });
});