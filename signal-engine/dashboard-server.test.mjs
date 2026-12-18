
import test from 'node:test';
import assert from 'node:assert/strict';
import { request } from 'node:http';
import { once } from 'node:events';

import {
  createDashboardServer
} from './dashboard-server.mjs';

// Profetix HTTP Security Tests v0.1

async function startServer(t, options = {}) {
  const server = createDashboardServer(options);

  server.listen(0, '127.0.0.1');

  await once(server, 'listening');

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close(error => {
        if (error) reject(error);
        else resolve();
      });
    });
  });

  return server.address().port;
}

function sendRequest(port, options = {}) {
  return new Promise((resolve, reject) => {
    const req = request({
      hostname: '127.0.0.1',
      port,
      path: options.path ?? '/',
      method: options.method ?? 'GET',
      headers: {
        Host: options.host ?? `127.0.0.1:${port}`
      },
      agent: false
    }, res => {
      let body = '';

      res.setEncoding('utf8');

      res.on('data', chunk => {
        body += chunk;
      });

      res.on('error', reject);

      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body
        });
      });
    });

    req.setTimeout(5000, () => {
      req.destroy(new Error('Request timed out'));
    });

    req.on('error', reject);
    req.end();
  });
}

test('serves the dashboard interface', async (t) => {
  const port = await startServer(t);
  const response = await sendRequest(port);

  assert.equal(response.status, 200);

  assert.match(
    response.headers['content-type'],
    /text\/html/
  );

  assert.match(
    response.body,
    /Intelligence Control Centre/
  );
});

test('serves dashboard JSON data', async (t) => {
  const port = await startServer(t, {
    loadDashboard: async () => ({
      status: 'healthy',
      actionRequired: false
    })
  });

  const response = await sendRequest(port, {
    path: '/api/dashboard'
  });

  assert.equal(response.status, 200);

  assert.match(
    response.headers['content-type'],
    /application\/json/
  );

  assert.deepEqual(JSON.parse(response.body), {
    status: 'healthy',
    actionRequired: false
  });
});

test('rejects unauthorized host headers', async (t) => {
  const port = await startServer(t);

  const response = await sendRequest(port, {
    host: 'external.example'
  });

  assert.equal(response.status, 403);
  assert.equal(response.body, 'Forbidden');
});

test('rejects non-GET requests', async (t) => {
  const port = await startServer(t);

  for (const method of [
    'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD'
  ]) {
    const response = await sendRequest(port, {
      method
    });

    assert.equal(response.status, 405);
    assert.equal(response.headers.allow, 'GET');
  }
});

test('rejects unknown routes', async (t) => {
  const port = await startServer(t);

  const response = await sendRequest(port, {
    path: '/unknown'
  });

  assert.equal(response.status, 404);
});

test('rejects direct private storage access', async (t) => {
  const port = await startServer(t);

  for (const path of [
    '/data/opportunities.json',
    '/data/executions.jsonl',
    '/.env'
  ]) {
    const response = await sendRequest(port, {
      path
    });

    assert.equal(response.status, 404);
  }
});

test('provides security response headers', async (t) => {
  const port = await startServer(t);
  const { headers } = await sendRequest(port);

  assert.equal(
    headers['cache-control'],
    'no-store'
  );

  assert.equal(
    headers['x-content-type-options'],
    'nosniff'
  );

  assert.equal(
    headers['x-frame-options'],
    'DENY'
  );

  assert.equal(
    headers['referrer-policy'],
    'no-referrer'
  );

  assert.match(
    headers['content-security-policy'],
    /default-src 'none'/
  );

  assert.match(
    headers['content-security-policy'],
    /frame-ancestors 'none'/
  );
});

test('conceals internal dashboard errors', async (t) => {
  const port = await startServer(t, {
    loadDashboard: async () => {
      throw new Error('Private internal information');
    }
  });

  const response = await sendRequest(port, {
    path: '/api/dashboard'
  });

  assert.equal(response.status, 500);

  assert.deepEqual(JSON.parse(response.body), {
    error: 'Dashboard unavailable'
  });

  assert.doesNotMatch(
    response.body,
    /Private internal information/
  );
});

test('blocks unauthorized requests before loading data', async (t) => {
  let calls = 0;

  const port = await startServer(t, {
    loadDashboard: async () => {
      calls++;
      return {};
    }
  });

  const response = await sendRequest(port, {
    path: '/api/dashboard',
    host: 'external.example'
  });

  assert.equal(response.status, 403);
  assert.equal(calls, 0);
});

test('handles dashboard serialization failures', async (t) => {
  const port = await startServer(t, {
    loadDashboard: async () => ({
      invalid: 1n
    })
  });

  const response = await sendRequest(port, {
    path: '/api/dashboard'
  });

  assert.equal(response.status, 500);

  assert.deepEqual(JSON.parse(response.body), {
    error: 'Dashboard unavailable'
  });
});
