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
function input(indices = [0], sourceDefinitions = definitions, v2 = false) {
  const fixtures = indices.map(i => {
    const [id, file, mime, hex] = sourceDefinitions[i], content = Buffer.from(hex, 'hex');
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
      const op = { kind, key, attachmentId: id, principal: { kind: 'ACTOR', actorId: actor, sessionId: session }, assertion: kind === 'READ' ? 'EXPECTED_DENIAL' : 'NORMAL_AUTHORIZATION', attemptKeys: kind === 'FINALIZE' ? (v2 ? [key + '-producer'] : [key + '-producer', key + '-status']) : [key + '-attempt'], charges: {}, slotKeys: [] };
      if (kind === 'INITIATE') op.body = structuredClone(initiation);
      if (kind === 'UPLOAD') Object.assign(op, { case: 'COMPLETE', contentType: f.mime, contentLength: f.bytes, transmittedBytes: f.bytes, inputSha256: f.sha256 });
      if (kind === 'FINALIZE' && !v2) Object.assign(op, { producerAttemptKey: op.attemptKeys[0], statusCharges: {} });
      if (kind === 'READ') Object.assign(op, { method: 'GET', variant: suffix === 'content' ? 'normalized' : 'thumbnail', range: null });
      operations.push(op);
    }
  }
  return { validationCase: v2 ? 'PINNED_INVALID_CONTENT_V2' : 'PINNED_INVALID_CONTENT_V1', approvedActorId: actor, fixtures, model: { schema: 1, envelope: {}, inventory: { actors: [{ id: actor, sessionIds: [session] }], attachments }, operations, allocationSlots: [] } };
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

// Reviewed literal bytes; no runtime rejection or authority proof.
const v2Definitions = [
  ["TXT_PDF_BOM_WS","pdf-bom.txt","text/plain","efbbbf20090d0a257044662d312e340a415343494920504446"],
  ["TXT_HTML_BOM_WS","html-bom.txt","text/plain","efbbbf20090d0a3c48544d4c3e"],
  ["TXT_DOCTYPE_BOM_WS","doctype-bom.txt","text/plain","efbbbf20090d0a3c21444f43545950452068746d6c3e"],
  ["TXT_SCRIPT_BOM_WS","script-bom.txt","text/plain","efbbbf20090d0a3c7363726970743e313c2f7363726970743e"],
  ["TXT_SVG_BOM_WS","svg-bom.txt","text/plain","efbbbf20090d0a3c7376672f3e"],
  ["TXT_XML_BOM_WS","xml-bom.txt","text/plain","efbbbf20090d0a3c3f786d6c2076657273696f6e3d22312e30223f3e"],
  ["TXT_SHEBANG_BOM_WS","shebang-bom.txt","text/plain","efbbbf20090d0a23212f62696e2f73680a78"],
  ["TXT_ZIP_LOCAL_BOM_WS","zip-local.txt","text/plain","efbbbf20090d0a504b0304"],
  ["TXT_ZIP_EMPTY_BOM_WS","zip-empty.txt","text/plain","efbbbf20090d0a504b0506"],
  ["TXT_ZIP_SPANNED_BOM_WS","zip-spanned.txt","text/plain","efbbbf20090d0a504b0708"],
  ["TXT_PE_BOM_WS","pe-bom.txt","text/plain","efbbbf20090d0a4d5a6173636969"],
  ["TXT_ELF_BOM_WS","elf-bom.txt","text/plain","efbbbf20090d0a7f454c46"],
  ["TXT_TRUNCATED_UTF8","truncated-utf8.txt","text/plain","e282"],
  ["TXT_OVERLONG_UTF8","overlong-utf8.txt","text/plain","c0af"],
  ["FULL_PNG_DECLARED_JPEG","wrong-full.jpg","image/jpeg","89504e470d0a1a0a0000000d4948445200000001000000010802000000907753de0000000970485973000003e8000003e801b57b526b0000000c4944415408d7636060600000000400012734270a0000000049454e44ae426082"]
];

const inputV2 = (indices = [0]) => input(indices, v2Definitions, true);
const compileV2 = x => api.compileInvalidContentV2Expectations(x);
test('V2 all fifteen literal pins compile single-producer frozen detached expectations', () => {
  for (let i=0;i<15;i++) {
    const x=inputV2([i]), result=compileV2(x);
    assert.equal(result.length,i===14?6:5); assert.ok(Object.isFrozen(result));
    assert.equal(result.filter(e=>e.resultKind==='INVALID_CONTENT').length,1);
    assert.deepEqual(x.model.operations[2].attemptKeys,[x.model.operations[2].key+'-producer']);
    for(const field of ['producerAttemptKey','statusCharges']) assert.ok(!Object.hasOwn(x.model.operations[2],field));
    for(const e of result){assert.ok(Object.isFrozen(e));assert.ok(Object.values(e).every(v=>typeof v==='string'));api.assertInvalidContentResult(e,...goodResult(e));}
    assert.throws(()=>api.compileInvalidContentExpectations(x));
  }
  assert.throws(()=>compileV2(input()));
});
test('V2 four-fixture selections including IMAGE preserve identity and preview coverage',()=>{
  for(const indices of [[0,1,2,3],[4,5,6,14],[10,11,12,13]]){
    const result=compileV2(inputV2(indices));assert.equal(new Set(result.map(e=>e.attachmentId)).size,4);
    assert.equal(new Set(result.map(e=>e.attemptKey)).size,result.length);assert.equal(result.length,indices.includes(14)?21:20);
    for(const e of result)api.assertInvalidContentResult(e,...goodResult(e));
  }
  for(const indices of [[],[0,1,2,3,4],[0,0],[14,0]])assert.throws(()=>compileV2(inputV2(indices)));
});
test('V2 every literal pin and supplied-byte mutation rejects',()=>{
  for(let i=0;i<15;i++){
    for(const field of ['id','file','mime','bytes','sha256','content']){
      const x=inputV2([i]);x.fixtures[0][field]=field==='bytes'?0:field==='content'?Buffer.alloc(x.fixtures[0].bytes):'wrong';
      assert.throws(()=>compileV2(x),i+':'+field);
    }
    const x=inputV2([i]);x.fixtures[0].content[0]^=1;assert.throws(()=>compileV2(x));
  }
});
test('V2 model, session, reservation, operation, upload and denial substitutions reject',()=>{
  const edits=[x=>x.extra=true,x=>x.validationCase='PINNED_INVALID_CONTENT_V1',x=>x.approvedActorId=session,x=>x.fixtures[0].extra=1,
    x=>x.model.schema=2,x=>x.model.extra=[],x=>x.model.inventory.actors.push({id:session,sessionIds:[session]}),x=>x.model.inventory.actors[0].sessionIds.push(actor),
    x=>x.model.inventory.attachments[0].ownerId=session,x=>x.model.inventory.attachments[0].id='invalid',x=>x.model.inventory.attachments[0].generation=actor,x=>x.model.inventory.attachments[0].parent={},
    x=>x.model.inventory.attachments[0].sourceSha256='0'.repeat(64),x=>x.model.inventory.attachments.push(x.model.inventory.attachments[0]),
    x=>x.model.operations.pop(),x=>x.model.operations.push(x.model.operations[0]),x=>x.model.operations.reverse(),
    x=>x.model.operations[2].producerAttemptKey=x.model.operations[2].attemptKeys[0],x=>x.model.operations[2].statusCharges={},x=>x.model.operations[2].attemptKeys.push('status'),
    x=>x.model.operations[0].attemptKeys.push('extra'),x=>x.model.operations[4].method='HEAD',x=>x.model.operations[4].range='bytes=0-1',x=>x.model.operations[4].variant='thumbnail',
    x=>x.model.operations[4].assertion='NORMAL_AUTHORIZATION',x=>x.model.operations[0].key='wrong',x=>x.model.operations[0].kind='DELETE',x=>x.model.operations[0].attemptKeys[0]='wrong',x=>x.model.operations[0].attachmentId=session];
  for(const field of ['kind','actorId','sessionId'])edits.push(x=>x.model.operations[0].principal[field]='wrong');
  for(const field of ['filename','mime','bytes','clientUploadId','scope'])edits.push(x=>x.model.operations[0].body[field]='wrong');
  for(const field of ['filename','mime','bytes'])edits.push(x=>x.model.inventory.attachments[0].initiation[field]='wrong');
  for(const field of ['case','contentType','contentLength','transmittedBytes','inputSha256'])edits.push(x=>x.model.operations[1][field]='wrong');
  for(const edit of edits){const x=inputV2();edit(x);assert.throws(()=>compileV2(x));}
  for(const field of ['id','clientUploadId']){const x=inputV2([0,1]);if(field==='id')x.model.inventory.attachments[1].id=x.model.inventory.attachments[0].id;else x.model.inventory.attachments[1].initiation.clientUploadId=x.model.inventory.attachments[0].initiation.clientUploadId;assert.throws(()=>compileV2(x));}
  const image=inputV2([14]);image.model.operations.pop();assert.throws(()=>compileV2(image));
});
test('V2 expectations reject forgeries and survive later input mutation',()=>{
  const x=inputV2([0,14]),result=compileV2(x);
  for(const e of result){assert.throws(()=>api.assertInvalidContentResult({...e},...goodResult(e)));assert.throws(()=>api.assertInvalidContentResult(structuredClone(e),...goodResult(e)));assert.throws(()=>{e.attachmentId=actor;});}
  x.fixtures[0].content.fill(0);x.model.operations[0].key='mutated';x.model.inventory.attachments[0].id=actor;
  for(const e of result)api.assertInvalidContentResult(e,...goodResult(e));
});
test('V2 every result kind rejects wrong statuses, identity, envelope, code, state and ID',()=>{
  for(const e of compileV2(inputV2([0,14]))){
    for(const status of [200,201,204,400,401,403,404,409,413,415,429,500,503]){const[r,b]=goodResult(e);if(status===r.status)continue;r.status=status;r.ok=status<400;assert.throws(()=>api.assertInvalidContentResult(e,r,b));}
    for(const field of ['operationKey','attemptKey','attachmentId','ok']){const[r,b]=goodResult(e);r[field]=field==='ok'?!r.ok:'wrong';assert.throws(()=>api.assertInvalidContentResult(e,r,b));}
    const[r,b]=goodResult(e);b.success=!b.success;assert.throws(()=>api.assertInvalidContentResult(e,r,b));
    if(b.error){b.success=false;b.error.code='OTHER';assert.throws(()=>api.assertInvalidContentResult(e,r,b));}
    if(b.data){b.success=true;for(const state of ['READY','PENDING','TEMPORARY','REJECTED','DELETED']){if(state===b.data.state)continue;const changed=structuredClone(b);changed.data.state=state;assert.throws(()=>api.assertInvalidContentResult(e,r,changed));}if(b.data.id)b.data.id=actor;else b.data.extra=true;assert.throws(()=>api.assertInvalidContentResult(e,r,b));}
  }
});
test('V2 proxy, accessor, coercion and huge spoofed buffer inputs reject without executing user code',()=>{
  let calls=0;const proxy=v=>new Proxy(v,{get(){calls++;throw Error('trap');},ownKeys(){calls++;throw Error('trap');},getOwnPropertyDescriptor(){calls++;throw Error('trap');},getPrototypeOf(){calls++;throw Error('trap');}});
  const edits=[x=>proxy(x),x=>{x.fixtures=proxy(x.fixtures);return x;},x=>{x.fixtures[0].content=proxy(x.fixtures[0].content);return x;},x=>{Object.defineProperty(x.model.operations[0],'kind',{get(){calls++;return 'INITIATE';}});return x;},x=>{x.approvedActorId={[Symbol.toPrimitive](){calls++;return actor;}};return x;},x=>{x.fixtures[0].content=Buffer.alloc(1000000);Object.defineProperty(x.fixtures[0].content,'length',{get(){calls++;return x.fixtures[0].bytes;}});return x;}];
  for(const edit of edits)assert.throws(()=>compileV2(edit(inputV2())));
  const e=compileV2(inputV2())[0],[r,b]=goodResult(e);
  for(const args of [[proxy(e),r,b],[e,proxy(r),b],[e,r,proxy(b)]])assert.throws(()=>api.assertInvalidContentResult(...args));
  Object.defineProperty(b.data,'state',{get(){calls++;return 'TEMPORARY';}});assert.throws(()=>api.assertInvalidContentResult(e,r,b));assert.equal(calls,0);
});
