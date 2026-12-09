'use strict';
// Inert expectations only: NOT an authority compiler or evidence of runtime rejection.
// Adoption MUST cold-compile the real manifest and call this helper AFTER sealing
// replaces session UUIDs, then pass each exact dispatched operation/attempt binding.
const { createHash } = require('node:crypto');
const { isProxy } = require('node:util').types;
const issued = new WeakSet();
const bufferByteLength = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), 'byteLength').get;
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const pins = [
  ['TXT_NUL', 'nul.txt', 'text/plain', 3, '59b271ae1bbcb1d31d41929817f4b16fb439eb4f31520b5ad1d5ce98920a7138'],
  ['TXT_EMBEDDED_BOM', 'bom.txt', 'text/plain', 5, '47a12dcb64e9ad8dc2c0819464d72388679ea0da7811edea2acedaf2f13deda7'],
  ['TXT_FOREIGN_PDF_HEADER', 'foreign.txt', 'text/plain', 16, '7dfd2b80df499f12a5740d2f0ac27c27549ca76b03158339618d4f7d2b22d233'],
  ['PNG_SIGNATURE_DECLARED_JPEG', 'wrong.jpg', 'image/jpeg', 8, '4c4b6a3be1314ab86138bef4314dde022e600960d8689a2c8f8631802d20dab6'],
];
const v1Spec = Object.freeze({ validationCase: "PINNED_INVALID_CONTENT_V1", maxFixtures: 3, paired: true, pins });
const v2Spec = Object.freeze({ validationCase: "PINNED_INVALID_CONTENT_V2", maxFixtures: 4, paired: false, pins: [
  ["TXT_PDF_BOM_WS","pdf-bom.txt","text/plain",25,"5b4cb5abbfe4f50292b0d85f721b5fecfe078949a4e851ec686606ab725e51a2"],
  ["TXT_HTML_BOM_WS","html-bom.txt","text/plain",13,"b39996a41779d74bd95e0fa55f127e9db346bc498b4f69c99d0be87133415510"],
  ["TXT_DOCTYPE_BOM_WS","doctype-bom.txt","text/plain",22,"201440e247b213951aad1b166b2975bb611dd282f6081e5b3480416a9355e5f5"],
  ["TXT_SCRIPT_BOM_WS","script-bom.txt","text/plain",25,"c0a18af2ae6fb2e8629ba7e16a85a4068083103bc090859f4590134d6416ae6e"],
  ["TXT_SVG_BOM_WS","svg-bom.txt","text/plain",13,"eccc511bbd3a5318af3a72264b0c45edad28275404f223dbb19e199d065b87dd"],
  ["TXT_XML_BOM_WS","xml-bom.txt","text/plain",28,"9d9a61c3122b0b6a0fcd1a52e358ce8c8f4beae921933a65a9f2443f5d701ac8"],
  ["TXT_SHEBANG_BOM_WS","shebang-bom.txt","text/plain",18,"326df903f6c972abf286e6a789c7fb4e8fedc9fce1ddd5d383c6665a26a0c83b"],
  ["TXT_ZIP_LOCAL_BOM_WS","zip-local.txt","text/plain",11,"6e61ea5ab17ad96188a72a8609ccdf523f644ab8dbfe7aa36f536240e7e8361f"],
  ["TXT_ZIP_EMPTY_BOM_WS","zip-empty.txt","text/plain",11,"14ad840a51a8f8318120f554b4d6a69368bee987d6d9ec8d215143731a8f890b"],
  ["TXT_ZIP_SPANNED_BOM_WS","zip-spanned.txt","text/plain",11,"ecd9111771c75b19a4bbd54a2ecbd64b6b196b69126ad457bedb7d4c425eaa6d"],
  ["TXT_PE_BOM_WS","pe-bom.txt","text/plain",14,"2e6bb4be9fe79f561e07b06a226e5f05aa84d34e5703e68b8f09e1f543e4789b"],
  ["TXT_ELF_BOM_WS","elf-bom.txt","text/plain",11,"0a5bf6ca24f42af8cdb00cc20c856a629dac4b8c4576d1471a82fabdc7d2ed21"],
  ["TXT_TRUNCATED_UTF8","truncated-utf8.txt","text/plain",2,"eed0eb1f664e53388c1f00a4a9ba9b8da60fe792af9eb5f6f4b5ee852a91f03f"],
  ["TXT_OVERLONG_UTF8","overlong-utf8.txt","text/plain",2,"caf573f0daa6960ecb26f8eddbc4e2059277ad5afc6f72ffd59a0ecead602a22"],
  ["FULL_PNG_DECLARED_JPEG","wrong-full.jpg","image/jpeg",90,"9173b65346198ec8d4208ae3b2b54ad4913c252f373b7e1638ed39dc84d2d4cd"]
] });
function isUuid(value) { return typeof value === 'string' && uuid.test(value); }
function check(condition) { if (!condition) throw Error('INVALID_CONTENT_CONTRACT'); }
// Read own data descriptors only. Reject proxies before reflection can invoke traps.
// These small projections cover contract fields; cold authority fields are not compiled here.
function record(value, allowed) {
  check(value !== null && typeof value === 'object' && !isProxy(value));
  check(Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
  const descriptors = Object.getOwnPropertyDescriptors(value), result = Object.create(null);
  for (const key of Reflect.ownKeys(descriptors)) {
    check(typeof key === 'string' && (!allowed || allowed.includes(key)));
    check(Object.hasOwn(descriptors[key], 'value'));
    result[key] = descriptors[key].value;
  }
  return result;
}
function list(value) {
  check(value !== null && typeof value === 'object' && !isProxy(value) && Array.isArray(value));
  check(Object.getPrototypeOf(value) === Array.prototype);
  const descriptors = Object.getOwnPropertyDescriptors(value), n = descriptors.length.value;
  check(n <= 1000 && Reflect.ownKeys(descriptors).length === n + 1);
  const result = [];
  for (let i = 0; i < n; i++) { check(descriptors[i] && Object.hasOwn(descriptors[i], 'value')); result.push(descriptors[i].value); }
  return result;
}
function keys(value, names) { check(Object.keys(value).length === names.length && names.every(k => Object.hasOwn(value, k))); }
function samePrimitives(a, b) {
  const names = Object.keys(a); keys(b, names);
  for (const k of names) check(['string', 'number', 'boolean'].includes(typeof a[k]) && a[k] === b[k]);
}
// These closed matrices cover unbound public Community discussion fixtures only.
function initiation(value) {
  const v = record(value, ['clientUploadId', 'scope', 'filename', 'mime', 'bytes']);
  keys(v, ['clientUploadId', 'scope', 'filename', 'mime', 'bytes']); check(isUuid(v.clientUploadId));
  const scope = record(v.scope, ['kind', 'postType', 'languageId', 'visibility']);
  keys(scope, ['kind', 'postType', 'languageId', 'visibility']);
  check(scope.kind === 'COMMUNITY' && scope.postType === 'DISCUSSION' && scope.visibility === 'PUBLIC' && isUuid(scope.languageId));
  return { ...v, scope };
}
function compileInvalidContentExpectations(value) { return compile(value, v1Spec); }
function compileInvalidContentV2Expectations(value) { return compile(value, v2Spec); }
// Private specs select fixed metadata only; callers cannot choose authority or modes.
function compile(value, spec) {
  const input = record(value, ['validationCase', 'approvedActorId', 'fixtures', 'model']);
  keys(input, ['validationCase', 'approvedActorId', 'fixtures', 'model']);
  check(input.validationCase === spec.validationCase && isUuid(input.approvedActorId));
  const fixtures = list(input.fixtures); check(fixtures.length >= 1 && fixtures.length <= spec.maxFixtures);
  // Accept the full canonical cold-model shape; do not project away its authority fields.
  const model = record(input.model, ['schema', 'envelope', 'inventory', 'operations', 'allocationSlots', 'objectIdentities', 'internalCleanup', 'normalizedCleanup', 'thumbnailCleanup']);
  check(model.schema === 1);
  const inventory = record(model.inventory, ['actors', 'attachments']);
  const actors = list(inventory.actors); check(actors.length === 1);
  const actor = record(actors[0], ['id', 'sessionIds']), sessions = list(actor.sessionIds);
  check(actor.id === input.approvedActorId && sessions.length === 1 && isUuid(sessions[0]));
  const attachments = list(inventory.attachments), operations = list(model.operations);
  check(attachments.length === fixtures.length);
  const output = [], attachmentIds = new Set(), clientIds = new Set(); let cursor = 0, previous = -1;
  for (let i = 0; i < fixtures.length; i++) {
    const f = record(fixtures[i], ['id', 'file', 'mime', 'bytes', 'sha256', 'content']);
    keys(f, ['id', 'file', 'mime', 'bytes', 'sha256', 'content']);
    const index = spec.pins.findIndex(p => p[0] === f.id); check(index > previous); previous = index;
    const pin = spec.pins[index];
    for (const [j, field] of ['id', 'file', 'mime', 'bytes', 'sha256'].entries()) check(f[field] === pin[j]);
    check(f.content !== null && typeof f.content === 'object' && !isProxy(f.content));
    check(Buffer.isBuffer(f.content) && Object.getPrototypeOf(f.content) === Buffer.prototype);
    check(bufferByteLength.call(f.content) === pin[3]);
    const descriptors = Object.getOwnPropertyDescriptors(f.content);
    check(Reflect.ownKeys(descriptors).length === f.bytes);
    for (let b = 0; b < f.bytes; b++) check(descriptors[b] && Object.hasOwn(descriptors[b], 'value'));
    check(createHash('sha256').update(f.content).digest('hex') === f.sha256);
    const a = record(attachments[i], ['id', 'ownerId', 'generation', 'parent', 'initiation', 'sourceSha256']);
    check(isUuid(a.id) && !attachmentIds.has(a.id) && a.ownerId === actor.id && a.generation === null && a.parent === null && a.sourceSha256 === f.sha256);
    attachmentIds.add(a.id);
    const init = initiation(a.initiation);
    check(init.filename === f.file && init.mime === f.mime && init.bytes === f.bytes && !clientIds.has(init.clientUploadId)); clientIds.add(init.clientUploadId);
    const steps = [['INITIATE', 'init'], ['UPLOAD', 'upload'], ['FINALIZE', 'finalize'], ['METADATA', 'metadata'], ['READ', 'content']];
    if (f.mime === 'image/jpeg') steps.push(['READ', 'thumbnail']);
    for (const [kind, suffix] of steps) {
      const common = ['kind', 'key', 'attachmentId', 'principal', 'assertion', 'attemptKeys', 'charges', 'slotKeys'];
      const extra = kind === 'INITIATE' ? ['body'] : kind === 'UPLOAD' ? ['case', 'contentType', 'contentLength', 'transmittedBytes', 'inputSha256'] : kind === 'FINALIZE' && spec.paired ? ['producerAttemptKey', 'statusCharges'] : kind === 'READ' ? ['method', 'variant', 'range'] : [];
      const op = record(operations[cursor++], [...common, ...extra]); keys(op, [...common, ...extra]);
      const key = f.id.toLowerCase() + '-' + suffix, principal = record(op.principal, ['kind', 'actorId', 'sessionId']);
      keys(principal, ['kind', 'actorId', 'sessionId']);
      check(op.kind === kind && op.key === key && op.attachmentId === a.id && principal.kind === 'ACTOR' && principal.actorId === actor.id && principal.sessionId === sessions[0]);
      check(op.assertion === (kind === 'READ' ? 'EXPECTED_DENIAL' : 'NORMAL_AUTHORIZATION'));
      const attempts = list(op.attemptKeys), expected = kind === 'FINALIZE' ? (spec.paired ? [key + '-producer', key + '-status'] : [key + '-producer']) : [key + '-attempt'];
      check(attempts.length === expected.length && attempts.every((attempt, j) => attempt === expected[j]));
      // Charges and slot contents remain cold-compiler authority; inspect data shape only.
      const charges = record(op.charges); check(Object.values(charges).every(v => typeof v === 'number'));
      check(list(op.slotKeys).every(v => typeof v === 'string'));
      if (kind === 'INITIATE') { const body = initiation(op.body); samePrimitives(init.scope, body.scope); const { scope: ignoredA, ...flatA } = init, { scope: ignoredB, ...flatB } = body; samePrimitives(flatA, flatB); }
      if (kind === 'UPLOAD') check(op.case === 'COMPLETE' && op.contentType === f.mime && op.contentLength === f.bytes && op.transmittedBytes === f.bytes && op.inputSha256 === f.sha256);
      if (kind === 'FINALIZE' && spec.paired) { check(op.producerAttemptKey === expected[0]); check(Object.values(record(op.statusCharges)).every(v => typeof v === 'number')); }
      if (kind === 'READ') check(op.method === 'GET' && op.variant === (suffix === 'content' ? 'normalized' : 'thumbnail') && op.range === null);
      for (const [j, attemptKey] of attempts.entries()) {
        const resultKind = kind === 'INITIATE' ? 'INITIATED' : kind === 'UPLOAD' ? 'PENDING' : kind === 'FINALIZE' && j === 0 ? 'INVALID_CONTENT' : kind === 'READ' ? 'UNAVAILABLE' : 'REJECTED';
        const expectation = Object.freeze({ operationKey: key, attemptKey, attachmentId: a.id, resultKind }); issued.add(expectation); output.push(expectation);
      }
    }
  }
  check(cursor === operations.length);
  return Object.freeze(output);
}
// response is an inert own-data projection of dispatched identity + HTTP status/ok;
// value is the parsed public JSON body, never the live Fetch Response object.
function assertInvalidContentResult(expectation, response, value) {
  check(expectation !== null && typeof expectation === 'object' && !isProxy(expectation) && issued.has(expectation));
  const r = record(response, ['operationKey', 'attemptKey', 'attachmentId', 'status', 'ok']); keys(r, ['operationKey', 'attemptKey', 'attachmentId', 'status', 'ok']);
  check(r.operationKey === expectation.operationKey && r.attemptKey === expectation.attemptKey && r.attachmentId === expectation.attachmentId);
  const body = record(value), kind = expectation.resultKind;
  if (kind === 'INVALID_CONTENT' || kind === 'UNAVAILABLE') {
    check(r.status === (kind === 'INVALID_CONTENT' ? 415 : 404) && r.ok === false && body.success === false);
    check(record(body.error).code === (kind === 'INVALID_CONTENT' ? 'ATTACHMENT_INVALID_CONTENT' : 'ATTACHMENT_UNAVAILABLE'));
    return;
  }
  check(r.status === (kind === 'INITIATED' ? 201 : 200) && r.ok === true && body.success === true);
  const data = record(body.data);
  check(data.state === (kind === 'INITIATED' ? 'TEMPORARY' : kind === 'PENDING' ? 'PENDING' : 'REJECTED'));
  if (kind === 'PENDING') keys(data, ['state']); else check(data.id === expectation.attachmentId);
}
module.exports = { compileInvalidContentExpectations, compileInvalidContentV2Expectations, assertInvalidContentResult };
