import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { loadMenu } from '../lib/load-menu';
import { startDevServer, sampleMenu } from './dev-server';

let url = '';
let close: () => Promise<void>;

beforeAll(async () => {
  const dev = await startDevServer();
  url = dev.url;
  close = dev.close;
}, 30000);

afterAll(async () => {
  await close();
});

describe('step 07: fetch the menu over HTTP', () => {
  it('loads the menu as JSON from the dev server', async () => {
    const menu = await loadMenu(`${url}/api/menu`);
    expect(menu).toEqual(sampleMenu);
  });

  it('trap: a wrong path answers 200 OK with index.html', async () => {
    const response = await fetch(`${url}/no-such-path`);
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toContain('text/html');
  });

  it('loadMenu refuses a wrong path because it is not JSON', async () => {
    await expect(loadMenu(`${url}/no-such-path`)).rejects.toThrow('404');
  });

  it('loadMenu refuses an error status', async () => {
    const fake = (async () =>
      new Response('nope', { status: 404 })) as typeof fetch;
    await expect(loadMenu('http://x/menu', fake)).rejects.toThrow('404');
  });
});