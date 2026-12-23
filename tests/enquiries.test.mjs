// Run with node --test tests/enquiries.test.mjs after npm ci. No external mail.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const dir = mkdtempSync('./.enquiry-tests-');
const { POST, whatsappUrl } = (() => {
  try {
    execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), 'src/app/api/contact/route.ts',
      'src/app/whatsapp.ts', '--outDir', dir, '--module', 'commonjs', '--target', 'es2022',
      '--skipLibCheck', '--esModuleInterop', '--strict'], { stdio: 'inherit' });
    return { ...require('../' + dir + '/api/contact/route.js'), ...require('../' + dir + '/whatsapp.js') };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
})();
const company = 'team@example.org';
const base = { name: 'Sam & Lee', email: 'test@example.org', formType: 'enquiry' };
function post(body, key = 'test-token-123456') {
  return POST(new Request('http://localhost/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify(body),
  }));
}
function mockMail(t, reject = -1) {
  process.env.RESEND_API_KEY = 'test-only';
  process.env.ADMIN_EMAIL = company;
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    calls.push({ ...JSON.parse(options.body), key: options.headers.get('Idempotency-Key') });
    if (calls.length === reject) return Response.json({ message: 'Rejected' }, { status: 422 });
    return Response.json({ id: 'test-only' });
  });
  return calls;
}

test('each form sends its details to the company first and a separate confirmation', async t => {
  const calls = mockMail(t);
  for (const [formType, fields, expected] of [
    ['contact', {subject: 'Route', message: '<hello>'}, '&lt;hello&gt;'],
    ['enquiry', {pkg: 'Highland Retreat', guests: '2'}, 'Highland Retreat'],
    ['wedding', {date: '2099-02-11', vision: 'Beach wedding'}, 'Beach wedding'],
    ['wellness', {intention: 'Detox & Purify'}, 'Detox &amp; Purify'],
  ]) {
    const email = formType + '@example.org';
    const response = await post({ ...base, email, formType, ...fields });
    assert.deepEqual(await response.json(), {success: true});
    const [admin, guest] = calls.splice(0);
    assert.deepEqual(admin.to, [company]);
    assert.equal(admin.reply_to, email);
    assert(admin.html.includes(expected));
    assert(admin.html.includes('Sam &amp; Lee'));
    assert.deepEqual(guest.to, [email]);
    assert.equal(guest.reply_to, company);
    assert.notEqual(admin.key, guest.key);
  }
});

test('invalid input and honeypot never reach Resend', async t => {
  const calls = mockMail(t);
  for (const input of [null, [], ...[{ formType: 'unknown' }, {formType: 'contact'}, {formType: 'wedding'},
    {email: 'invalid'}, {website: 'spam'}, {name: 'bad\nheader'}, {guests: '51'}, {guests:'1.2'},
    {from:'2099-02-30'}, {from:'2099-02-02',to:'2099-02-01'}, {phone: {}}].map(x=>({...base,...x}))]) {
    assert.equal((await post(input)).status, 422);
  }
  assert.equal((await post({...base, message: 'a'.repeat(33000)})).status, 413);
  assert.equal(calls.length, 0);
});

test('missing recipient fails closed', async t => {
  const calls = mockMail(t);
  delete process.env.ADMIN_EMAIL;
  assert.equal((await post(base)).status, 503);
  assert.equal(calls.length, 0);
});
test('company failure never confirms to the traveller', async t => {
  const calls = mockMail(t, 1);
  assert.equal((await post(base)).status, 503);
  assert.equal(calls.length, 1);
});
test('confirmation failure preserves success and retry keys remain stable', async t => {
  const calls = mockMail(t, 2);
  const data = {...base,email:'retry@example.org'};
  assert.equal((await post(data)).status, 200);
  await post(data);
  await post({...data, guests:'4'});
  assert.equal(calls[0].key, calls[2].key);
  assert.equal(calls[1].key, calls[3].key);
  assert.notEqual(calls[0].key, calls[4].key);
});
test('repeated submissions are limited', async t => {
  mockMail(t);
  const data = {...base, email:'limit@example.org'};
  for (let i=0;i<5;i++) assert.equal((await post(data)).status, 200);
  assert.equal((await post(data)).status, 429);
});
test('WhatsApp includes trip context without URL parameters', () => {
  const url = new URL(whatsappUrl('/tours/highland-retreat?name=private'));
  assert.equal(url.pathname, '/94773157171');
  assert.match(url.searchParams.get('text'), /Highland Retreat/);
  assert(!url.href.includes('private'));
});
