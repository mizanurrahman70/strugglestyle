// Starts an Express app on a random port and returns a fetch bound to it.
import { once } from 'node:events';

export async function serve(app) {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  return {
    base,
    request: (path, init) => fetch(base + path, init),
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}
