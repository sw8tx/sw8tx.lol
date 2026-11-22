import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/contact.ts';

test('retired endpoint never reads a body, secret, cache or external provider', async t => {
  t.mock.method(globalThis, 'fetch', () => { throw Error('Unexpected external request'); });
  const context = new Proxy({}, { get() { throw Error('Legacy endpoint used request or credentials'); } });
  for (const method of ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE']) {
    const response = onRequest(context);
    assert.equal(response.status, 410, method);
    assert.deepEqual(await response.json(), { error: 'contact_form_retired' });
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal(response.headers.get('X-Content-Type-Options'), 'nosniff');
  }
  assert.equal(globalThis.fetch.mock.callCount(), 0);
});
