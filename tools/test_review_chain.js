// Offline test table for .github/scripts/review-chain.js. No network, no GitHub.
// Run: node tools/test_review_chain.js

const c = require('../.github/scripts/review-chain.js');

let failed = 0;
let count = 0;
function eq(name, got, want) {
  count += 1;
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    failed += 1;
    process.stdout.write(`FAIL ${name}: ${JSON.stringify(got)} != ${JSON.stringify(want)}\n`);
  }
}

const H = 'a'.repeat(40);
const OLD = 'b'.repeat(40);

// liveMode: both the variable and the token
eq('live: both set', c.liveMode('true', 'true'), true);
eq('live: variable TRUE any case', c.liveMode('TRUE', 'true'), true);
eq('live: no token', c.liveMode('true', 'false'), false);
eq('live: no variable', c.liveMode('', 'true'), false);
eq('live: undefined', c.liveMode(undefined, undefined), false);

// toInvalidate: only results bound to a head
eq('invalidate: results only', c.toInvalidate(['alpha', 'recensio-facta', 'held', 'omega', 'recensio']),
  ['alpha', 'recensio-facta', 'omega']);
eq('invalidate: nothing', c.toInvalidate(['ai-review', 'held']), []);

// parseVerdict
eq('verdict: facta', c.parseVerdict('{"verdict":"facta","summary":"ok","blocking":[]}', 'recensio').verdict, 'facta');
eq('verdict: facta with blocking becomes emenda',
  c.parseVerdict('{"verdict":"facta","summary":"x","blocking":["broken link"]}', 'recensio').verdict, 'emenda');
eq('verdict: alpha with blocking becomes emenda',
  c.parseVerdict({ verdict: 'alpha', summary: '', blocking: ['a'] }, 'judicium').verdict, 'emenda');
eq('verdict: judicium kept', c.parseVerdict({ verdict: 'judicium', summary: '', blocking: [] }, 'judicium').verdict, 'judicium');
eq('verdict: alpha is not a gate-1 word', c.parseVerdict('{"verdict":"alpha"}', 'recensio'), null);
eq('verdict: garbage', c.parseVerdict('not json', 'recensio'), null);
eq('verdict: empty', c.parseVerdict('', 'judicium'), null);

// labelFor
eq('label: facta', c.labelFor('recensio', 'facta'), 'recensio-facta');
eq('label: emenda', c.labelFor('recensio', 'emenda'), 'recensio-emenda');
eq('label: alpha', c.labelFor('judicium', 'alpha'), 'alpha');
eq('label: judicium sets none', c.labelFor('judicium', 'judicium'), null);

// substitute reviews
const subs = c.DEFAULT_SUBSTITUTES;
eq('sub: copilot on head', c.isSubstituteReview({ user: { login: 'copilot-pull-request-reviewer[bot]' }, commit_id: H }, H, subs), true);
eq('sub: old head', c.isSubstituteReview({ user: { login: 'gemini-code-assist[bot]' }, commit_id: OLD }, H, subs), false);
eq('sub: a person is not a substitute', c.isSubstituteReview({ user: { login: 'someone' }, commit_id: H }, H, subs), false);
eq('sub: list from variable', c.isSubstituteReview({ user: { login: 'X' }, commit_id: H }, H, c.list('x, y', subs)), true);

// who may ask for gate 2
eq('alpha ask: owner', c.mayAskAlpha('Eaprime1', 'Eaprime1', ['claude[bot]']), true);
eq('alpha ask: listed navigo', c.mayAskAlpha('claude[bot]', 'Eaprime1', ['claude[bot]']), true);
eq('alpha ask: stranger', c.mayAskAlpha('copilot', 'Eaprime1', ['claude[bot]']), false);

// gate 2 preconditions
const passed = { recensio: { head: H, result: 'facta' } };
const green = [{ name: 'lint', status: 'completed', conclusion: 'success' }, { name: 'x', status: 'completed', conclusion: 'skipped' }];
eq('pre: all met', c.alphaPreconditions({ state: passed, head: H, draft: false, checks: green, unresolved: 0 }).ok, true);
eq('pre: vicaria counts', c.alphaPreconditions({ state: { recensio: { head: H, result: 'vicaria' } }, head: H, draft: false, checks: [], unresolved: 0 }).ok, true);
eq('pre: emenda does not', c.alphaPreconditions({ state: { recensio: { head: H, result: 'emenda' } }, head: H, draft: false, checks: [], unresolved: 0 }).ok, false);
eq('pre: old head', c.alphaPreconditions({ state: { recensio: { head: OLD, result: 'facta' } }, head: H, draft: false, checks: [], unresolved: 0 }).ok, false);
eq('pre: draft', c.alphaPreconditions({ state: passed, head: H, draft: true, checks: [], unresolved: 0 }).reasons, ['the PR is a draft']);
eq('pre: failing check', c.alphaPreconditions({ state: passed, head: H, draft: false, checks: [{ name: 'lint', status: 'completed', conclusion: 'failure' }], unresolved: 0 }).reasons,
  ['checks not green: lint']);
eq('pre: running check', c.alphaPreconditions({ state: passed, head: H, draft: false, checks: [{ name: 'ci', status: 'in_progress', conclusion: null }], unresolved: 0 }).reasons,
  ['checks still running: ci']);
eq('pre: own check ignored', c.alphaPreconditions({ state: passed, head: H, draft: false, checks: [{ name: 'chain · judicium', status: 'in_progress', conclusion: null }], unresolved: 0, ownChecks: ['chain · judicium'] }).ok, true);
eq('pre: open thread', c.alphaPreconditions({ state: passed, head: H, draft: false, checks: [], unresolved: 2 }).reasons, ['2 review thread(s) unresolved']);
eq('pre: no gate 1 at all', c.alphaPreconditions({ state: {}, head: H, draft: false, checks: [], unresolved: 0 }).ok, false);

// omega
eq('omega: stranger removed', c.omegaCheck({ sender: 'claude[bot]', owner: 'Eaprime1', state: {}, head: H }).keep, false);
eq('omega: owner with alpha', c.omegaCheck({ sender: 'eaprime1', owner: 'Eaprime1', state: { judicium: { head: H, result: 'alpha' } }, head: H }).withAlpha, true);
eq('omega: owner without alpha still kept', c.omegaCheck({ sender: 'Eaprime1', owner: 'Eaprime1', state: {}, head: H }).keep, true);
eq('omega: alpha on old head does not count', c.omegaCheck({ sender: 'Eaprime1', owner: 'Eaprime1', state: { judicium: { head: OLD, result: 'alpha' } }, head: H }).withAlpha, false);

// record round trip
const st = { recensio: { head: H, result: 'facta', by: 'claude', at: '2026-12-31 12:00' } };
c.note(st, 'hello');
const body = c.renderRecord(st, H, true);
eq('record: starts with mark', body.startsWith(c.MARK), true);
eq('record: state reads back', c.readState(body).recensio.result, 'facta');
eq('record: dry run title', body.includes('(dry run)'), true);
eq('record: old head shown', c.renderRecord(st, OLD, false).includes('old head aaaaaaa'), true);
eq('record: no state', c.readState('plain text'), {});
const many = {};
for (let i = 0; i < 20; i += 1) c.note(many, `n${i}`);
eq('notes: capped at 12', many.notes.length, 12);

process.stdout.write(`${count - failed}/${count} passed\n`);
process.exit(failed ? 1 : 0);
