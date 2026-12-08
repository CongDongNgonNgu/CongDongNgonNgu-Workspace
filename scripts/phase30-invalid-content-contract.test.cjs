'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const api = require('./phase30-invalid-content-contract.cjs');
const actor = '11111111-1111-4111-8111-111111111111';
const session = '22222222-2222-4222-8222-222222222222';
const definitions = [
  ['TXT_NUL', 'nul.txt', 'text/plain', '610062'],
  ['TXT_EMBEDDED_BOM', 'bom.txt', 'text/plain', '61efbbbf62'],
  ['TXT_FOREIGN_PDF_HEADER', 'foreign.txt', 'text/plain', '255044462d312e340a66697874757265'],
  ['PNG_SIGNATURE_DECLARED_JPEG', 'wrong.jpg', 'image/jpeg', '89504e470d0a1a0a'],
];
function input(indices = [0]) {
  const fixtures = indices.map(i => {
    const [id, file, mime, hex] = definitions[i], content = Buffer.from(hex, 'hex');
    return { id, file, mime, bytes: content.length, sha256: crypto.createHash('sha256').update(content).digest('hex'), content };
  });
  const attachments = [], operations = [];
  for (const [i, f] of fixtures.entries()) {
    const id = `33333333-3333-4333-8333-${String(i + 1).padStart(12, '0')}`;
    const initiation = { clientUploadId: `44444444-4444-4444-8444-${String(i + 1).padStart(12, '0')}`, scope: { kind: 'COMMUNITY', postType: 'DISCUSSION', languageId: '55555555-5555-4555-8555-555555555555', visibility: 'PUBLIC' }, filename: f.file, mime: f.mime, bytes: f.bytes };
    attachments.push({ id, ownerId: actor, generation: null, parent: null, initiation, sourceSha256: f.sha256 });
    const steps = [['INITIATE', 'init'], ['UPLOAD', 'upload'], ['FINALIZE', 'finalize'], ['METADATA', 'metadata'], ['READ', 'content']];
    if (f.mime === 'image/jpeg') steps.push(['READ', 'thumbnail']);
    for (const [kind, suffix] of steps) {
      const key = f.id.toLowerCase() + '-' + suffix;
      const op = { kind, key, attachmentId: id, principal: { kind: 'ACTOR', actorId: actor, sessionId: session }, assertion: kind === 'READ' ? 'EXPECTED_DENIAL' : 'NORMAL_AUTHORIZATION', attemptKeys: kind === 'FINALIZE' ? [key + '-producer', key + '-status'] : [key + '-attempt'], charges: {}, slotKeys: [] };
      if (kind === 'INITIATE') op.body = structuredClone(initiation);
      if (kind === 'UPLOAD') Object.assign(op, { case: 'COMPLETE', contentType: f.mime, contentLength: f.bytes, transmittedBytes: f.bytes, inputSha256: f.sha256 });
      if (kind === 'FINALIZE') Object.assign(op, { producerAttemptKey: op.attemptKeys[0], statusCharges: {} });
      if (kind === 'READ') Object.assign(op, { method: 'GET', variant: suffix === 'content' ? 'normalized' : 'thumbnail', range: null });
      operations.push(op);
    }
  }
  return { validationCase: 'PINNED_INVALID_CONTENT_V1', approvedActorId: actor, fixtures, model: { schema: 1, envelope: {}, inventory: { actors: [{ id: actor, sessionIds: [session] }], attachments }, operations, allocationSlots: [] } };
}
function goodResult(e) {
  const response = { operationKey: e.operationKey, attemptKey: e.attemptKey, attachmentId: e.attachmentId, status: e.resultKind === 'INITIATED' ? 201 : e.resultKind === 'INVALID_CONTENT' ? 415 : e.resultKind === 'UNAVAILABLE' ? 404 : 200, ok: !['INVALID_CONTENT', 'UNAVAILABLE'].includes(e.resultKind) };
  const body = e.resultKind === 'INVALID_CONTENT' ? { success: false, error: { code: 'ATTACHMENT_INVALID_CONTENT', message: 'public' } } : e.resultKind === 'UNAVAILABLE' ? { success: false, error: { code: 'ATTACHMENT_UNAVAILABLE' } } : { success: true, data: e.resultKind === 'PENDING' ? { state: 'PENDING' } : { id: e.attachmentId, state: e.resultKind === 'INITIATED' ? 'TEMPORARY' : 'REJECTED' } };
  return [response, body];
}
test('each pinned fixture compiles exact ordered expectations and accepts its public response contract', () => {
  for (let i = 0; i < 4; i++) {
    const result = api.compileInvalidContentExpectations(input([i]));
    assert.equal(result.length, i === 3 ? 7 : 6);
    assert.ok(Object.isFrozen(result));
    for (const e of result) {
      assert.ok(Object.isFrozen(e));
      assert.ok(Object.values(e).every(v => typeof v === 'string'));
      api.assertInvalidContentResult(e, ...goodResult(e));
    }
  }
});
test('two and three distinct canonical selections preserve attachment/attempt binding', () => {
  for (const selection of [[0, 3], [0, 1, 2], [1, 2, 3]]) {
    const x = input(selection), result = api.compileInvalidContentExpectations(x);
    assert.equal(new Set(result.map(e => e.attachmentId)).size, selection.length);
    assert.equal(new Set(result.map(e => e.attemptKey)).size, result.length);
    for (const e of result) api.assertInvalidContentResult(e, ...goodResult(e));
  }
});
test('empty, four, duplicate, reordered, unknown selections and extra input fields fail closed', () => {
  for (const ids of [[], [0, 1, 2, 3], [0, 0], [3, 0]]) assert.throws(() => api.compileInvalidContentExpectations(input(ids)));
  for (const edit of [x => x.validationCase = 'TRUNCATED_MP4', x => x.fixtures[0].id = 'ANY', x => x.extra = true, x => x.fixtures[0].extra = true]) {
    const x = input(); edit(x); assert.throws(() => api.compileInvalidContentExpectations(x));
  }
});
test('every fixture pin and supplied byte mutation rejects', () => {
  for (const field of ['file', 'mime', 'bytes', 'sha256', 'content']) {
    const x = input(); x.fixtures[0][field] = field === 'bytes' ? 4 : field === 'content' ? Buffer.from('bad') : 'wrong';
    assert.throws(() => api.compileInvalidContentExpectations(x), field);
  }
});
test('model identities, owner, principal, session, initiation and upload fields reject substitution', () => {
  const mutations = [
    x => x.approvedActorId = session, x => x.model.inventory.actors.push({ id: session, sessionIds: [session] }),
    x => x.model.inventory.actors[0].sessionIds.push(actor), x => x.model.inventory.attachments[0].ownerId = session,
    x => x.model.inventory.attachments[0].id = 'invalid', x => x.model.inventory.attachments[0].sourceSha256 = '0'.repeat(64),
    x => x.model.inventory.attachments.push(structuredClone(x.model.inventory.attachments[0])),
    x => x.model.operations[0].attachmentId = session,
  ];
  for (const field of ['kind', 'actorId', 'sessionId']) mutations.push(x => x.model.operations[0].principal[field] = 'wrong');
  for (const field of ['filename', 'mime', 'bytes', 'clientUploadId', 'scope']) mutations.push(x => x.model.operations[0].body[field] = 'wrong');
  for (const field of ['filename', 'mime', 'bytes']) mutations.push(x => x.model.inventory.attachments[0].initiation[field] = 'wrong');
  for (const field of ['case', 'contentType', 'contentLength', 'transmittedBytes', 'inputSha256']) mutations.push(x => x.model.operations[1][field] = 'wrong');
  for (const edit of mutations) { const x = input(); edit(x); assert.throws(() => api.compileInvalidContentExpectations(x)); }
  const duplicate = input([0, 1]); duplicate.model.inventory.attachments[1].id = duplicate.model.inventory.attachments[0].id;
  assert.throws(() => api.compileInvalidContentExpectations(duplicate));
});
test('exact operation and attempt coverage, ordering, producer and denial variants are mandatory', () => {
  const edits = [x => x.model.operations.pop(), x => x.model.operations.push(x.model.operations[0]), x => x.model.operations.reverse(), x => x.model.operations[2].attemptKeys.reverse(), x => x.model.operations[2].producerAttemptKey = x.model.operations[2].attemptKeys[1], x => x.model.operations[2].attemptKeys.pop(), x => x.model.operations[0].attemptKeys.push('extra'), x => x.model.operations[4].method = 'HEAD', x => x.model.operations[4].range = 'bytes=0-1', x => x.model.operations[4].variant = 'thumbnail', x => x.model.operations[4].assertion = 'NORMAL_AUTHORIZATION', x => x.model.operations[0].key = 'other', x => x.model.operations[0].attemptKeys[0] = 'other', x => x.model.operations[0].kind = 'DELETE', x => x.model.operations[0].extra = true];
  for (const edit of edits) { const x = input(); edit(x); assert.throws(() => api.compileInvalidContentExpectations(x)); }
  const image = input([3]); image.model.operations.pop(); assert.throws(() => api.compileInvalidContentExpectations(image));
});
test('expectations are privately issued, immutable and detached from input mutations', () => {
  const x = input(), e = api.compileInvalidContentExpectations(x)[0], args = goodResult(e);
  assert.throws(() => api.assertInvalidContentResult({ ...e }, ...args));
  assert.throws(() => api.assertInvalidContentResult(structuredClone(e), ...args));
  assert.throws(() => { e.resultKind = 'PENDING'; });
  x.fixtures[0].content.fill(0); x.model.operations[0].key = 'mutated'; x.model.inventory.attachments[0].id = actor;
  api.assertInvalidContentResult(e, ...args);
});
test('result binding and all erroneous statuses, envelopes, codes, states and IDs fail closed', () => {
  for (const e of api.compileInvalidContentExpectations(input([0, 3]))) {
    for (const status of [200, 201, 400, 401, 403, 404, 409, 415, 500, 503]) {
      const [res, body] = goodResult(e); if (status === res.status) continue;
      res.status = status; res.ok = status < 400; assert.throws(() => api.assertInvalidContentResult(e, res, body));
    }
    for (const field of ['operationKey', 'attemptKey', 'attachmentId', 'ok']) {
      const [res, body] = goodResult(e); res[field] = field === 'ok' ? !res.ok : 'wrong';
      assert.throws(() => api.assertInvalidContentResult(e, res, body));
    }
    const [res, body] = goodResult(e); body.success = !body.success; assert.throws(() => api.assertInvalidContentResult(e, res, body));
    if (body.error) { body.success = false; body.error.code = 'ATTACHMENTS_UNAVAILABLE'; assert.throws(() => api.assertInvalidContentResult(e, res, body)); }
    if (body.data) {
      body.success = true;
      for (const state of ['READY', 'DELETED', 'REJECTED', 'PENDING', 'TEMPORARY']) { const b = structuredClone(body); if (state === b.data.state) continue; b.data.state = state; assert.throws(() => api.assertInvalidContentResult(e, res, b)); }
      if (body.data.id) { body.data.id = 'wrong'; assert.throws(() => api.assertInvalidContentResult(e, res, body)); }
      else { body.data.extra = true; assert.throws(() => api.assertInvalidContentResult(e, res, body)); }
    }
  }
});
test('getters and proxies on inspected inputs/results reject without executing user code', () => {
  let calls = 0;
  const proxy = value => new Proxy(value, { get() { calls++; throw Error('trap'); }, ownKeys() { calls++; throw Error('trap'); }, getOwnPropertyDescriptor() { calls++; throw Error('trap'); }, getPrototypeOf() { calls++; throw Error('trap'); } });
  const edits = [x => proxy(x), x => { x.fixtures = proxy(x.fixtures); return x; }, x => { x.fixtures[0] = proxy(x.fixtures[0]); return x; }, x => { x.fixtures[0].content = proxy(x.fixtures[0].content); return x; }, x => { x.model.operations[0].principal = proxy(x.model.operations[0].principal); return x; }, x => { Object.defineProperty(x.model.operations[0], 'kind', { get() { calls++; return 'INITIATE'; } }); return x; }];
  for (const edit of edits) assert.throws(() => api.compileInvalidContentExpectations(edit(input())));
  const e = api.compileInvalidContentExpectations(input())[0], [res, body] = goodResult(e);
  assert.throws(() => api.assertInvalidContentResult(proxy(e), res, body));
  assert.throws(() => api.assertInvalidContentResult(e, proxy(res), body));
  assert.throws(() => api.assertInvalidContentResult(e, res, proxy(body)));
  Object.defineProperty(body.data, 'state', { get() { calls++; return 'TEMPORARY'; } });
  assert.throws(() => api.assertInvalidContentResult(e, res, body));
  assert.equal(calls, 0);
});
test('UUID fields reject objects without invoking string coercion', () => {
  let calls = 0;
  const evil = { toString() { calls++; return actor; }, [Symbol.toPrimitive]() { calls++; return actor; } };
  for (const edit of [x => x.approvedActorId = evil, x => x.model.inventory.actors[0].sessionIds[0] = evil, x => x.model.inventory.attachments[0].id = evil, x => x.model.inventory.attachments[0].initiation.clientUploadId = evil, x => x.model.inventory.attachments[0].initiation.scope.languageId = evil]) {
    const x = input(); edit(x); assert.throws(() => api.compileInvalidContentExpectations(x));
  }
  assert.equal(calls, 0);
});
test('accepts the canonical nine-field cold model without stripping authority fields', () => {
  const x = input([0, 3]);
  // Same top-level shape as the real cold model. The authority compiler, not this
  // helper, owns validity and completeness of these identity/cleanup records.
  Object.assign(x.model, {
    objectIdentities: [{ attachmentId: x.model.inventory.attachments[0].id, variant: 'source', operationKey: 'txt_nul-upload', attemptId: '66666666-6666-4666-8666-666666666666', objectId: '77777777-7777-4777-8777-777777777777', putClaimId: '88888888-8888-4888-8888-888888888888', supervisionId: '99999999-9999-4999-8999-999999999999' }],
    internalCleanup: [{ key: 'txt_nul-cleanup-source', sourceOperationKey: 'txt_nul-upload', retirementOperationKey: 'txt_nul-finalize', attachmentId: x.model.inventory.attachments[0].id, objectId: '77777777-7777-4777-8777-777777777777', jobSlotKey: 'txt_nul-source-job' }],
    normalizedCleanup: [],
    thumbnailCleanup: [],
  });
  const before = structuredClone(x.model), expectations = api.compileInvalidContentExpectations(x);
  assert.equal(Object.keys(x.model).length, 9);
  assert.deepEqual(x.model, before);
  for (const e of expectations) api.assertInvalidContentResult(e, ...goodResult(e));
  x.model.foreignAuthorityField = [];
  assert.throws(() => api.compileInvalidContentExpectations(x));
});
