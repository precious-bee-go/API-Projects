import { createServer } from 'vite';
import { createServer as createNetServer } from 'node:net';

export const sampleMenu = {
  name: 'Chez Maman Suzanne',
  items: [{ name: 'Ndolè plantain', price: 1500 }],
};

async function freePort(): Promise<number> {
  return new Promise((resolve) => {
    const s = createNetServer();
    s.listen(0, () => {
      const port = (s.address() as { port: number }).port;
      s.close(() => resolve(port));
    });
  });
}

export async function startDevServer() {
  const port = await freePort();
  const server = await createServer({
    logLevel: 'silent',
    server: { port, strictPort: true },
    plugins: [
      {
        name: 'test-menu-api',
        configureServer(s) {
          s.middlewares.use('/api/menu', (_req, res) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(sampleMenu));
          });
        },
      },
    ],
  });
  await server.listen();
  return {
    url: `http://localhost:${port}`,
    close: () => server.close(),
  };
}