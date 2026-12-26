import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRequest, createAiMiddleware } from '../server/ai.mjs';
import { Readable } from 'node:stream';

test('message and chat input are validated', () => {
  assert.ok(validateRequest({kind:'message', text:'sample'}));
  assert.ok(validateRequest({kind:'chat', text:'sample'}));
  assert.equal(validateRequest({kind:'unknown', text:'sample'}), null);
  assert.equal(validateRequest({kind:'message', text:''}), null);
  assert.equal(validateRequest({kind:'chat', text:'x'.repeat(12001)}), null);
});
test('media requires allowed MIME and base64 within limits', () => {
  assert.ok(validateRequest({kind:'media',mimeType:'image/png',data:'aGVsbG8='}));
  assert.equal(validateRequest({kind:'media',mimeType:'text/html',data:'aGVsbG8='}), null);
  assert.equal(validateRequest({kind:'media',mimeType:'image/png',data:'invalid !!!'}), null);
});
test('local AI middleware rejects origin and masks provider errors', async () => {
  const handler = createAiMiddleware({generate: async req => {
    if (req.contents[0].parts[0].text === 'fail') throw Error('private-provider-error');
    return 'SUSPICIOUS | sample';
  }});
  const req = async (body, origin, overrides = {}) => {
    const data = Buffer.from(JSON.stringify(body));
    const request = Readable.from([data]);
    request.method = 'POST';
    request.headers = {host:'127.0.0.1:3000', origin, 'content-type':'application/json', 'content-length':String(data.length), ...overrides};
    const response = {
      headersSent: false,
      writeHead(status) { this.status = status; this.headersSent = true; },
      end(payload) { this.body = JSON.parse(payload); }
    };
    await handler(request, response);
    return response;
  };
  assert.equal((await req({kind:'message',text:'sample'},'http://example.org')).status,403);
  assert.equal((await req({kind:'message',text:'sample'},'http://127.0.0.1:3000')).status,200);
  assert.equal((await req({kind:'message',text:'sample'},'http://127.0.0.1:3000',{'content-length':'99999999'})).status,413);
  const fail = await req({kind:'message',text:'fail'},'http://127.0.0.1:3000');
  assert.equal(fail.status,502);
  assert.equal(fail.body.error,'AI request failed');
});
