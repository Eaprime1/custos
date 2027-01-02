// Offline test table for .github/scripts/review-chain.js. No network, no GitHub.
// Run: node tools/test_review_chain.js

const chain = require('../.github/scripts/review-chain.js');

let failed = 0;
let count = 0;
function eq(name, got, want) {
  count += 1;
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    failed += 1;
    process.stdout.write(`FAIL ${name}: ${JSON.stringify(got)} != ${JSON.stringify(want)}\n`);
  }
}

const HEAD_SHA = 'a'.repeat(40);
const OLD_SHA = 'b'.repeat(40);

// liveMode: both the variable and the token
eq('live: both set', chain.liveMode('true', 'true'), true);
eq('live: variable TRUE any case', chain.liveMode('TRUE', 'true'), true);
eq('live: no token', chain.liveMode('true', 'false'), false);
eq('live: no variable', chain.liveMode('', 'true'), false);
eq('live: undefined', chain.liveMode(), false);

// toInvalidate: only results bound to a head
eq('invalidate: results only', chain.toInvalidate(['alpha', 'recensio-facta', 'held', 'omega', 'recensio']),
  ['alpha', 'recensio-facta', 'omega']);
eq('invalidate: nothing', chain.toInvalidate(['ai-review', 'held']), []);

// parseVerdict
eq('verdict: facta', chain.parseVerdict('{"verdict":"facta","summary":"ok","blocking":[]}', 'recensio').verdict, 'facta');
eq('verdict: facta with blocking becomes emenda',
  chain.parseVerdict('{"verdict":"facta","summary":"x","blocking":["broken link"]}', 'recensio').verdict, 'emenda');
eq('verdict: alpha with blocking becomes emenda',
  chain.parseVerdict({ verdict: 'alpha', summary: '', blocking: ['a'] }, 'judicium').verdict, 'emenda');
eq('verdict: judicium kept', chain.parseVerdict({ verdict: 'judicium', summary: '', blocking: [] }, 'judicium').verdict, 'judicium');
eq('verdict: alpha is not a gate-1 word', chain.parseVerdict('{"verdict":"alpha"}', 'recensio'), null);
eq('verdict: garbage', chain.parseVerdict('not json', 'recensio'), null);
eq('verdict: empty', chain.parseVerdict('', 'judicium'), null);

// labelFor
eq('label: facta', chain.labelFor('recensio', 'facta'), 'recensio-facta');
eq('label: emenda', chain.labelFor('recensio', 'emenda'), 'recensio-emenda');
eq('label: alpha', chain.labelFor('judicium', 'alpha'), 'alpha');
eq('label: judicium sets none', chain.labelFor('judicium', 'judicium'), null);

// gate1Swap: one gate-1 result at a time; a failing gate 1 revokes Alpha
eq('swap: facta', chain.gate1Swap('facta'), { add: 'recensio-facta', remove: ['recensio-emenda', 'recensio-vicaria'] });
eq('swap: vicaria', chain.gate1Swap('vicaria'), { add: 'recensio-vicaria', remove: ['recensio-facta', 'recensio-emenda'] });
eq('swap: emenda revokes alpha', chain.gate1Swap('emenda'), { add: 'recensio-emenda', remove: ['recensio-facta', 'recensio-vicaria', 'alpha'] });

// vicariaResult: a change request is not a pass
eq('vicaria: approved', chain.vicariaResult('APPROVED'), 'vicaria');
eq('vicaria: commented', chain.vicariaResult('commented'), 'vicaria');
eq('vicaria: changes requested', chain.vicariaResult('CHANGES_REQUESTED'), 'emenda');
eq('pre: substitute emenda blocks', chain.alphaPreconditions({ state: { recensio: { head: HEAD_SHA, result: 'emenda' } }, head: HEAD_SHA, draft: false, checks: [], unresolved: 0 }).ok, false);

// substituteMayRecord: Claude's own verdict on this head stands, unless the substitute is stricter
const ASKED = { recensio: HEAD_SHA };
eq('sub record: nothing yet', chain.substituteMayRecord({ asked: ASKED }, HEAD_SHA, 'vicaria'), true);
eq('sub record: pass not asked on this head', chain.substituteMayRecord({}, HEAD_SHA, 'vicaria'), false);
eq('sub record: pass asked on an old head', chain.substituteMayRecord({ asked: { recensio: OLD_SHA } }, HEAD_SHA, 'vicaria'), false);
eq('sub record: unasked change request still counts', chain.substituteMayRecord({}, HEAD_SHA, 'emenda'), true);
eq('sub record: over claude emenda', chain.substituteMayRecord({ asked: ASKED, recensio: { head: HEAD_SHA, result: 'emenda', by: 'claude' } }, HEAD_SHA, 'vicaria'), false);
eq('sub record: over claude facta', chain.substituteMayRecord({ asked: ASKED, recensio: { head: HEAD_SHA, result: 'facta', by: 'claude' } }, HEAD_SHA, 'vicaria'), false);
eq('sub record: stricter change request', chain.substituteMayRecord({ recensio: { head: HEAD_SHA, result: 'facta', by: 'claude' } }, HEAD_SHA, 'emenda'), true);
eq('sub record: claude on old head', chain.substituteMayRecord({ asked: ASKED, recensio: { head: OLD_SHA, result: 'emenda', by: 'claude' } }, HEAD_SHA, 'vicaria'), true);

eq('sub record: pass over a substitute emenda', chain.substituteMayRecord({ asked: ASKED, recensio: { head: HEAD_SHA, result: 'emenda', by: 'chatgpt-codex-connector[bot]' } }, HEAD_SHA, 'vicaria'), false);
eq('sub record: pass over a substitute pass', chain.substituteMayRecord({ asked: ASKED, recensio: { head: HEAD_SHA, result: 'vicaria', by: 'gemini-code-assist[bot]' } }, HEAD_SHA, 'vicaria'), true);

const subs = chain.DEFAULT_SUBSTITUTES;

// substituteVerdict: latest review per substitute on this head; any change request wins
const rv = (login, state, commit) => ({ user: { login }, state, commit_id: commit || HEAD_SHA });
eq('verdict sub: none', chain.substituteVerdict([], HEAD_SHA, subs), null);
eq('verdict sub: one approve', chain.substituteVerdict([rv('gemini-code-assist[bot]', 'APPROVED')], HEAD_SHA, subs).result, 'vicaria');
eq('verdict sub: codex blocks over later gemini comment', chain.substituteVerdict([rv('chatgpt-codex-connector[bot]', 'CHANGES_REQUESTED'), rv('gemini-code-assist[bot]', 'COMMENTED')], HEAD_SHA, subs).result, 'emenda');
eq('verdict sub: reviewer later approves', chain.substituteVerdict([rv('chatgpt-codex-connector[bot]', 'CHANGES_REQUESTED'), rv('chatgpt-codex-connector[bot]', 'APPROVED')], HEAD_SHA, subs).result, 'vicaria');
eq('verdict sub: old head ignored', chain.substituteVerdict([rv('gemini-code-assist[bot]', 'CHANGES_REQUESTED', OLD_SHA)], HEAD_SHA, subs), null);
eq('verdict sub: person ignored', chain.substituteVerdict([rv('Eaprime1', 'CHANGES_REQUESTED')], HEAD_SHA, subs), null);

// staleBound: result labels the record does not back for this head
eq('stale: old-head alpha and gate 1', chain.staleBound(['alpha', 'recensio-facta', 'held'], { recensio: { head: OLD_SHA }, judicium: { head: OLD_SHA } }, HEAD_SHA), ['alpha', 'recensio-facta']);
eq('stale: current head kept', chain.staleBound(['alpha', 'recensio-facta'], { recensio: { head: HEAD_SHA, result: 'facta' }, judicium: { head: HEAD_SHA, result: 'alpha' } }, HEAD_SHA), []);
eq('stale: emenda record does not back alpha', chain.staleBound(['alpha'], { judicium: { head: HEAD_SHA, result: 'emenda' } }, HEAD_SHA), ['alpha']);
eq('stale: wrong gate-1 label on this head', chain.staleBound(['recensio-facta', 'recensio-emenda'], { recensio: { head: HEAD_SHA, result: 'emenda' } }, HEAD_SHA), ['recensio-facta']);
eq('stale: substitute label backed', chain.staleBound(['recensio-vicaria'], { recensio: { head: HEAD_SHA, result: 'vicaria' } }, HEAD_SHA), []);
eq('stale: omega on this head kept', chain.staleBound(['omega'], { omega: { head: HEAD_SHA, result: 'signed' } }, HEAD_SHA), []);
eq('stale: omega with no record', chain.staleBound(['omega', 'recensio'], {}, HEAD_SHA), ['omega']);

// substitute reviews
eq('sub: copilot on head', chain.isSubstituteReview({ user: { login: 'copilot-pull-request-reviewer[bot]' }, commit_id: HEAD_SHA, state: 'COMMENTED' }, HEAD_SHA, subs), true);
eq('sub: old head', chain.isSubstituteReview({ user: { login: 'gemini-code-assist[bot]' }, commit_id: OLD_SHA }, HEAD_SHA, subs), false);
eq('sub: no user', chain.isSubstituteReview({ commit_id: HEAD_SHA }, HEAD_SHA, subs), false);
eq('sub: a person is not a substitute', chain.isSubstituteReview({ user: { login: 'someone' }, commit_id: HEAD_SHA }, HEAD_SHA, subs), false);
eq('sub: list from variable', chain.isSubstituteReview({ user: { login: 'X' }, commit_id: HEAD_SHA, state: 'APPROVED' }, HEAD_SHA, chain.list('x, y', subs)), true);

// who may ask for gate 2
eq('alpha ask: owner', chain.mayAskAlpha('Eaprime1', 'Eaprime1', ['claude[bot]']), true);
eq('alpha ask: listed navigo', chain.mayAskAlpha('claude[bot]', 'Eaprime1', ['claude[bot]']), true);
eq('alpha ask: stranger', chain.mayAskAlpha('copilot', 'Eaprime1', ['claude[bot]']), false);

// gate 2 preconditions
const passed = { recensio: { head: HEAD_SHA, result: 'facta' } };
const green = [{ name: 'lint', status: 'completed', conclusion: 'success' }, { name: 'x', status: 'completed', conclusion: 'skipped' }];
eq('pre: all met', chain.alphaPreconditions({ state: passed, head: HEAD_SHA, draft: false, checks: green, unresolved: 0 }).ok, true);
eq('pre: vicaria counts', chain.alphaPreconditions({ state: { recensio: { head: HEAD_SHA, result: 'vicaria' } }, head: HEAD_SHA, draft: false, checks: [], unresolved: 0 }).ok, true);
eq('pre: emenda does not', chain.alphaPreconditions({ state: { recensio: { head: HEAD_SHA, result: 'emenda' } }, head: HEAD_SHA, draft: false, checks: [], unresolved: 0 }).ok, false);
eq('pre: old head', chain.alphaPreconditions({ state: { recensio: { head: OLD_SHA, result: 'facta' } }, head: HEAD_SHA, draft: false, checks: [], unresolved: 0 }).ok, false);
eq('pre: draft', chain.alphaPreconditions({ state: passed, head: HEAD_SHA, draft: true, checks: [], unresolved: 0 }).reasons, ['the PR is a draft']);
eq('pre: failing check', chain.alphaPreconditions({ state: passed, head: HEAD_SHA, draft: false, checks: [{ name: 'lint', status: 'completed', conclusion: 'failure' }], unresolved: 0 }).reasons,
  ['checks not green: lint']);
eq('pre: running check', chain.alphaPreconditions({ state: passed, head: HEAD_SHA, draft: false, checks: [{ name: 'ci', status: 'in_progress', conclusion: null }], unresolved: 0 }).reasons,
  ['checks still running: ci']);
eq('pre: own check ignored', chain.alphaPreconditions({ state: passed, head: HEAD_SHA, draft: false, checks: [{ name: 'chain · judicium', status: 'in_progress', conclusion: null }], unresolved: 0, ownChecks: ['chain · judicium'] }).ok, true);
eq('pre: open thread', chain.alphaPreconditions({ state: passed, head: HEAD_SHA, draft: false, checks: [], unresolved: 2 }).reasons, ['2 review thread(s) unresolved']);
eq('pre: no gate 1 at all', chain.alphaPreconditions({ state: {}, head: HEAD_SHA, draft: false, checks: [], unresolved: 0 }).ok, false);

// omega
eq('omega: stranger removed', chain.omegaCheck({ sender: 'claude[bot]', owner: 'Eaprime1', state: {}, head: HEAD_SHA }).keep, false);
eq('omega: owner with alpha', chain.omegaCheck({ sender: 'eaprime1', owner: 'Eaprime1', state: { judicium: { head: HEAD_SHA, result: 'alpha' } }, head: HEAD_SHA }).withAlpha, true);
eq('omega: owner without alpha still kept', chain.omegaCheck({ sender: 'Eaprime1', owner: 'Eaprime1', state: {}, head: HEAD_SHA }).keep, true);
eq('omega: alpha on old head does not count', chain.omegaCheck({ sender: 'Eaprime1', owner: 'Eaprime1', state: { judicium: { head: OLD_SHA, result: 'alpha' } }, head: HEAD_SHA }).withAlpha, false);

// record round trip
const st = { recensio: { head: HEAD_SHA, result: 'facta', by: 'claude', at: '2026-12-31 12:00' } };
chain.note(st, 'hello');
const body = chain.renderRecord(st, HEAD_SHA, true);
eq('record: starts with mark', body.startsWith(chain.MARK), true);
eq('record: state reads back', chain.readState(body).recensio.result, 'facta');
eq('record: dry run title', body.includes('(dry run)'), true);
eq('record: old head shown', chain.renderRecord(st, OLD_SHA, false).includes('old head aaaaaaa'), true);
eq('record: no state', chain.readState('plain text'), {});
const dismissed = { user: { login: 'gemini-code-assist[bot]' }, commit_id: HEAD_SHA, state: 'DISMISSED' };
eq('sub: dismissed review does not stand', chain.isSubstituteReview(dismissed, HEAD_SHA, chain.DEFAULT_SUBSTITUTES), false);
eq('sub: dismissed review gives no verdict', chain.substituteVerdict([dismissed], HEAD_SHA, chain.DEFAULT_SUBSTITUTES), null);
eq('sub: commented review stands', chain.isSubstituteReview({ ...dismissed, state: 'COMMENTED' }, HEAD_SHA, chain.DEFAULT_SUBSTITUTES), true);
const tricky = { recensio: { head: HEAD_SHA, result: 'facta' }, notes: ['a note with <!-- x {} --> inside'] };
const trickyBody = chain.renderRecord(tricky, HEAD_SHA, false);
eq('record: comment delimiters in notes round-trip', chain.readState(trickyBody).notes[0], 'a note with <!-- x {} --> inside');
eq('record: state line holds no raw -->', trickyBody.split('\n')[1].slice(0, -4).includes('-->'), false);
const st2 = { name: 'ci/legacy', status: 'in_progress', conclusion: 'pending' };
eq('status: pending status is pending', chain.statusAsCheck({ context: 'ci/legacy', state: 'pending' }), st2);
eq('status: failing status blocks alpha', chain.alphaPreconditions({ state: { recensio: { head: HEAD_SHA, result: 'facta' } }, head: HEAD_SHA, draft: false, checks: [chain.statusAsCheck({ context: 'ci/legacy', state: 'failure' })], unresolved: 0 }).ok, false);
eq('own checks: listed', chain.OWN_CHECKS.includes('chain · judicium'), true);
const many = {};
for (let i = 0; i < 20; i += 1) chain.note(many, `n${i}`);
eq('notes: capped at 12', many.notes.length, 12);

process.stdout.write(`${count - failed}/${count} passed\n`);
process.exit(failed ? 1 : 0);
