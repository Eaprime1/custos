// Custos — Catena Recensionis: the three-gate review chain (pilot, dry run until live).
// Design: docs/review-chain.md. Labels proposed for the lexicon to confirm.
//
//   Gate 1  Recensio          paid Claude review, or a substitute navigo's review
//   Gate 2  Judicium Nostrum  the project's own review ("Us"); a pass sets `alpha`
//   Gate 3  Omega             the owner's sign-off; the merge go-ahead stays his
//
// Each gate is bound to one head commit. Any new push takes the result labels off,
// because a review covered the earlier head. This module never merges, never seals,
// never approves a PR and never edits files.

const MARK = '<!-- review-chain -->';
const STATE_RE = /<!-- review-chain-state (\{[\s\S]*?\}) -->/;

const LABELS = {
  recensioAsk: 'recensio',            // request gate 1 (anyone with triage: owner or a navigo)
  recensioDone: 'recensio-facta',     // gate 1 passed: Claude found nothing blocking
  recensioFix: 'recensio-emenda',     // gate 1 found something to fix
  recensioSub: 'recensio-vicaria',    // gate 1 done by a substitute navigo
  alphaAsk: 'judicium-nostrum',       // request gate 2 (the navigo after its own review, or the owner)
  alpha: 'alpha',                     // gate 2 passed: the project's go-ahead
  omega: 'omega',                     // gate 3: the owner's sign-off, owner only
};

// Result labels that one head earns and the next head loses.
const BOUND = [LABELS.recensioDone, LABELS.recensioFix, LABELS.recensioSub, LABELS.alpha, LABELS.omega];

// Review authors accepted as a substitute gate 1. Login names are best known, not all verified;
// the repo variable REVIEW_CHAIN_SUBSTITUTES (comma list) replaces this list.
const DEFAULT_SUBSTITUTES = [
  'copilot-pull-request-reviewer[bot]',
  'chatgpt-codex-connector[bot]',
  'gemini-code-assist[bot]',
];

const VERDICTS = {
  recensio: ['facta', 'emenda'],
  judicium: ['alpha', 'emenda', 'judicium'],
};

const short = (sha) => String(sha || '').slice(0, 7);
const list = (s, fallback) => {
  const items = String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
  return items.length ? items : fallback;
};

// Live only when the owner has flipped the variable AND the token exists.
function liveMode(varValue, secretSet) {
  return String(varValue).toLowerCase() === 'true' && String(secretSet) === 'true';
}

// The labels to take off when the head moves.
function toInvalidate(labelNames) {
  return labelNames.filter((n) => BOUND.includes(n));
}

const PASS = { recensio: 'facta', judicium: 'alpha' };
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();

function readJson(raw) {
  if (typeof raw !== 'string') return raw || null;
  try { return JSON.parse(raw); } catch { return null; }
}

const blockingOf = (v) => (Array.isArray(v.blocking) ? v.blocking.map(String).slice(0, 20) : []);

// A structured verdict from the Claude step, or null when it is missing or malformed.
function parseVerdict(raw, gate) {
  const v = readJson(raw);
  if (!VERDICTS[gate]?.includes(v?.verdict)) return null;
  const blocking = blockingOf(v);
  // A pass with blocking findings is not a pass.
  const verdict = v.verdict === PASS[gate] && blocking.length ? 'emenda' : v.verdict;
  return { verdict, summary: String(v.summary || '').slice(0, 1500), blocking };
}

const GATE1_RESULTS = { facta: LABELS.recensioDone, emenda: LABELS.recensioFix, vicaria: LABELS.recensioSub };

// The labels to add and take off when gate 1 ends with this result. Only one gate-1 result stands
// at a time, and a gate 1 that now fails also takes Alpha away.
function gate1Swap(result) {
  const add = GATE1_RESULTS[result];
  const remove = Object.values(GATE1_RESULTS).filter((l) => l !== add);
  if (result === 'emenda') remove.push(LABELS.alpha);
  return { add, remove };
}

// A substitute navigo's review state as a gate-1 result. A change request is not a pass.
const vicariaResult = (reviewState) => (String(reviewState).toUpperCase() === 'CHANGES_REQUESTED' ? 'emenda' : 'vicaria');

// May a substitute's review record gate 1 on this head? Not over Claude's own verdict on the same
// head, unless the substitute is the stricter one (a change request).
// A pass never overwrites a change request on the same head, whoever made it: only a new head or a
// fresh Claude review (the recensio label) clears an emenda.
// A substitute's pass also needs gate 1 to have been asked (the recensio label) on this head, so an
// unasked review never stands in for the paid review. A change request always counts.
const askedOn = (state, head) => state?.asked?.recensio === head;
const yieldsToPass = (g1, head) => g1?.head !== head || (g1.by !== 'claude' && g1.result !== 'emenda');

function substituteMayRecord(state, head, result) {
  if (result === 'emenda') return true;
  return askedOn(state, head) && yieldsToPass(state?.recensio, head);
}

// The gate-1 verdict from every substitute review on this head, read from the API rather than
// one event, so a review whose event was dropped from the queue still counts. The latest review
// of each reviewer stands; any change request among them makes the verdict emenda.
function latestSubstituteReviews(reviews, head, allowed) {
  const latest = new Map();
  for (const r of reviews || []) {
    if (isSubstituteReview(r, head, allowed)) latest.set(String(r.user.login).toLowerCase(), r);
  }
  return [...latest.values()];
}

function substituteVerdict(reviews, head, allowed) {
  const standing = latestSubstituteReviews(reviews, head, allowed);
  if (!standing.length) return null;
  const pick = standing.find((r) => vicariaResult(r.state) === 'emenda') || standing[standing.length - 1];
  return { result: vicariaResult(pick.state), by: pick.user.login, state: pick.state };
}

// Result labels on the PR that the record does not back for this head: each must come off.
// A label is backed only by the matching result on this head, not by the head alone.
const GATE1_RESULT_OF = Object.fromEntries(Object.entries(GATE1_RESULTS).map(([r, l]) => [l, r]));

function backedBy(state, head, label) {
  if (label in GATE1_RESULT_OF) return passedOn(state?.recensio, head, [GATE1_RESULT_OF[label]]);
  if (label === LABELS.alpha) return passedOn(state?.judicium, head, ['alpha']);
  return state?.omega?.head === head;
}

function staleBound(labelNames, state, head) {
  return labelNames.filter((n) => BOUND.includes(n) && !backedBy(state, head, n));
}

// The result label for a verdict.
function labelFor(gate, verdict) {
  if (gate === 'recensio') return verdict === 'facta' ? LABELS.recensioDone : LABELS.recensioFix;
  return verdict === 'alpha' ? LABELS.alpha : null;
}

// Is this submitted review a substitute navigo's gate 1 for the current head?
// Dismissed and pending reviews do not stand, so they never count as a gate 1.
const STANDING_REVIEW = ['APPROVED', 'CHANGES_REQUESTED', 'COMMENTED'];

function isSubstituteReview(review, head, allowed) {
  const login = review?.user?.login;
  if (!login || !allowed.some((a) => same(a, login))) return false;
  return review.commit_id === head && STANDING_REVIEW.includes(String(review.state).toUpperCase());
}

// May this sender ask for gate 2? The owner, or a listed navigo actor.
function mayAskAlpha(sender, owner, allowed) {
  return same(sender, owner) || allowed.some((a) => same(a, sender));
}

const OK_CONCLUSIONS = ['success', 'neutral', 'skipped'];

// Did this gate end with one of these results on this head?
function passedOn(gate, head, results) {
  return gate?.head === head && results.includes(gate.result);
}

// Reasons the other checks on the head are not yet green. ownChecks: this chain's own jobs, ignored.
function checkReasons(checks, ownChecks) {
  const own = ownChecks || [];
  const others = (checks || []).filter((c) => !own.includes(c.name));
  const pending = others.filter((c) => c.status !== 'completed').map((c) => c.name);
  const failed = others.filter((c) => c.status === 'completed' && !OK_CONCLUSIONS.includes(c.conclusion)).map((c) => c.name);
  const reasons = [];
  if (pending.length) reasons.push(`checks still running: ${pending.join(', ')}`);
  if (failed.length) reasons.push(`checks not green: ${failed.join(', ')}`);
  return reasons;
}

// Everything gate 2 needs before the project's review may run.
// checks: [{ name, status, conclusion }].
function alphaPreconditions({ state, head, draft, checks, unresolved, ownChecks }) {
  const reasons = [];
  if (draft) reasons.push('the PR is a draft');
  if (!passedOn(state?.recensio, head, ['facta', 'vicaria'])) reasons.push(`gate 1 (recensio) has not passed on head ${short(head)}`);
  reasons.push(...checkReasons(checks, ownChecks));
  if (unresolved > 0) reasons.push(`${unresolved} review thread(s) unresolved`);
  return { ok: reasons.length === 0, reasons };
}

const OMEGA_NOTES = {
  true: 'given with Alpha on this head',
  false: 'given without Alpha on this head (owner\'s call)',
};

// Omega: the owner's label only. Without Alpha on this head it is still his call; it is recorded as such.
function omegaCheck({ sender, owner, state, head }) {
  if (!same(sender, owner)) return { keep: false, note: 'only the owner gives Omega' };
  const withAlpha = passedOn(state?.judicium, head, ['alpha']);
  return { keep: true, withAlpha, note: OMEGA_NOTES[withAlpha] };
}

function readState(body) {
  const m = String(body || '').match(STATE_RE);
  if (!m) return {};
  try { return JSON.parse(m[1]); } catch { return {}; }
}

const GATE_ROWS = [
  ['recensio', 'Gate 1 · Recensio'],
  ['judicium', 'Gate 2 · Judicium Nostrum (Alpha)'],
  ['omega', 'Gate 3 · Omega'],
];

// The state as JSON with < and > escaped, so no review text inside it can close the HTML comment.
const stateJson = (state) => JSON.stringify(state).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');

function renderRecord(state, head, dryRun) {
  const rows = GATE_ROWS.map(([key, title]) => {
    const g = state[key];
    if (!g) return `| ${title} | open | | | |`;
    const current = g.head === head ? 'this head' : `old head ${short(g.head)}`;
    return `| ${title} | ${g.result} | \`${short(g.head)}\` (${current}) | ${g.by || ''} | ${g.at || ''} |`;
  });
  const notes = (state.notes || []).slice(-6).map((n) => `- ${n}`);
  return [
    MARK,
    `<!-- review-chain-state ${stateJson(state)} -->`,
    `## ⛓ Catena Recensionis${dryRun ? ' (dry run)' : ''}`,
    '',
    `Head \`${short(head)}\`. A new push clears every result below.`,
    '',
    '| Gate | Result | Head | By | When (UTC) |',
    '|---|---|---|---|---|',
    ...rows,
    '',
    notes.length ? '**Notes**' : '',
    ...notes,
    '',
    '_Labels: `recensio` asks gate 1, `judicium-nostrum` asks gate 2, `omega` is the owner\'s. Nothing here merges._',
  ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
}

function stamp() {
  return new Date().toISOString().slice(0, 16).replace('T', ' ');
}

function note(state, text) {
  state.notes = [...(state.notes || []), `${stamp()} ${text}`].slice(-12);
  return state;
}

// ---- GitHub side (used by .github/workflows/review-chain.yml) ----

async function findRecord({ github, repo, number }) {
  const all = await github.paginate(github.rest.issues.listComments, { ...repo, issue_number: number, per_page: 100 });
  return all.find((c) => c.user?.login === 'github-actions[bot]' && (c.body || '').startsWith(MARK)) || null;
}

async function loadState(ctx) {
  const rec = await findRecord(ctx);
  return { rec, state: rec ? readState(rec.body) : {} };
}

// The PR's head as it is now, not as the event that started this run saw it.
async function currentHead({ github, repo, number }) {
  const { data } = await github.rest.pulls.get({ ...repo, pull_number: number });
  return data.head.sha;
}

// Removes the result labels the record does not back for the PR's current head. Returns their names.
async function reconcile(ctx, state) {
  const head = await currentHead(ctx);
  const stale = staleBound(await currentLabels(ctx), state, head);
  for (const name of stale) await removeLabel(ctx, name);
  return { head, stale };
}

async function saveState({ github, repo, number, rec, state, dryRun }) {
  // Every run reconciles against the PR's current head, fetched now: a label from an older head comes
  // off even if a review of that head finished after the push, and a label the record backs for the
  // current head stays, even if a delayed cleanup runs after it was set.
  const { head } = await reconcile({ github, repo, number }, state);
  const body = renderRecord(state, head, dryRun);
  if (rec) await github.rest.issues.updateComment({ ...repo, comment_id: rec.id, body });
  else await github.rest.issues.createComment({ ...repo, issue_number: number, body });
}

const LABEL_COLORS = {
  'recensio': ['1d76db', 'Ask gate 1: the paid Claude review (or a substitute navigo)'],
  'recensio-facta': ['0e8a16', 'Gate 1 passed on this head'],
  'recensio-emenda': ['d93f0b', 'Gate 1 found something to fix'],
  'recensio-vicaria': ['5319e7', 'Gate 1 done by a substitute navigo on this head'],
  'judicium-nostrum': ['1d76db', 'Ask gate 2: the project\'s own review (Us)'],
  'alpha': ['0e8a16', 'Gate 2 passed: the project\'s go-ahead on this head'],
  'omega': ['000000', 'Gate 3: the owner\'s sign-off (owner only)'],
};

async function ensureLabel({ github, repo }, name) {
  try { await github.rest.issues.getLabel({ ...repo, name }); } catch (e) {
    if (e.status !== 404) throw e;
    const [color, description] = LABEL_COLORS[name] || ['ededed', ''];
    await github.rest.issues.createLabel({ ...repo, name, color, description });
  }
}

async function addLabel(ctx, name) {
  await ensureLabel(ctx, name);
  await ctx.github.rest.issues.addLabels({ ...ctx.repo, issue_number: ctx.number, labels: [name] });
}

async function removeLabel(ctx, name) {
  try { await ctx.github.rest.issues.removeLabel({ ...ctx.repo, issue_number: ctx.number, name }); } catch (e) {
    if (e.status !== 404) throw e;
  }
}

const THREADS_Q = `query($o:String!,$r:String!,$n:Int!,$c:String){repository(owner:$o,name:$r){pullRequest(number:$n){
  reviewThreads(first:100, after:$c){nodes{isResolved} pageInfo{hasNextPage endCursor}}}}}`;

// Counts unresolved review threads across every page.
async function unresolvedThreads({ github, repo, number }) {
  let count = 0;
  let cursor = null;
  do {
    const d = await github.graphql(THREADS_Q, { o: repo.owner, r: repo.repo, n: number, c: cursor });
    const threads = d.repository.pullRequest.reviewThreads;
    count += threads.nodes.filter((t) => !t.isResolved).length;
    cursor = threads.pageInfo.hasNextPage ? threads.pageInfo.endCursor : null;
  } while (cursor);
  return count;
}

async function listReviews({ github, repo, number }) {
  return github.paginate(github.rest.pulls.listReviews, { ...repo, pull_number: number, per_page: 100 });
}

// The PR's labels as they are now, not as an event payload saw them.
async function currentLabels({ github, repo, number }) {
  const labels = await github.paginate(github.rest.issues.listLabelsOnIssue, { ...repo, issue_number: number, per_page: 100 });
  return labels.map((l) => l.name);
}

// Creates any of the seven chain labels that the repo lacks, so the ask labels can be picked in the UI.
async function ensureAllLabels(ctx) {
  for (const name of Object.values(LABELS)) await ensureLabel(ctx, name);
}

// True, with a note, when the PR's head is no longer the head a result was earned on.
async function headMoved(ctx, state, head, what) {
  const now = await currentHead(ctx);
  if (now === head) return false;
  note(state, `${what} for ${short(head)} not applied: the head moved to ${short(now)}.`);
  return true;
}

// Records gate 1 and leaves exactly one gate-1 result label. A failing gate 1 revokes Alpha.
// Returns false, and records nothing, when the head has moved since the review started.
async function applyGate1(ctx, state, { head, result, by }) {
  if (await headMoved(ctx, state, head, `Gate 1 (${result})`)) return false;
  state.recensio = { head, result, by, at: stamp() };
  const swap = gate1Swap(result);
  for (const name of swap.remove) await removeLabel(ctx, name);
  await addLabel(ctx, swap.add);
  if (result === 'emenda' && state.judicium) {
    delete state.judicium;
    note(state, 'Alpha withdrawn: gate 1 no longer passes.');
  }
  return true;
}

// Records gate 2. Alpha stands only while the latest project review passes. Returns the label set,
// null when none, or false when the head moved and nothing was recorded.
async function applyGate2(ctx, state, { head, result, by }) {
  if (await headMoved(ctx, state, head, `Gate 2 (${result})`)) return false;
  state.judicium = { head, result, by, at: stamp() };
  const label = labelFor('judicium', result);
  if (label) await addLabel(ctx, label);
  else await removeLabel(ctx, LABELS.alpha);
  return label;
}

// A commit status (the older status API) in the same shape as a check run.
const statusAsCheck = (s) => ({ name: s.context, status: s.state === 'pending' ? 'in_progress' : 'completed', conclusion: s.state });

// Check runs and commit statuses on the head: gate 2 needs both green.
async function headChecks({ github, repo, head }) {
  const runs = await github.paginate(github.rest.checks.listForRef, { ...repo, ref: head, per_page: 100 });
  const { data } = await github.rest.repos.getCombinedStatusForRef({ ...repo, ref: head, per_page: 100 });
  return [
    ...runs.map((r) => ({ name: r.name, status: r.status, conclusion: r.conclusion })),
    ...(data.statuses || []).map(statusAsCheck),
  ];
}

// This chain's own jobs, left out when gate 2 reads the checks on the head.
const OWN_CHECKS = ['chain · recensio', 'chain · vicaria', 'chain · judicium', 'chain · omega', 'chain · head moved'];

module.exports = {
  MARK, LABELS, BOUND, DEFAULT_SUBSTITUTES, VERDICTS,
  OWN_CHECKS, backedBy, statusAsCheck,
  liveMode, toInvalidate, parseVerdict, labelFor, isSubstituteReview, mayAskAlpha, gate1Swap, vicariaResult, substituteMayRecord, staleBound, substituteVerdict,
  alphaPreconditions, omegaCheck, readState, renderRecord, note, list, short, stamp,
  loadState, saveState, addLabel, removeLabel, unresolvedThreads, headChecks,
  currentLabels, ensureAllLabels, applyGate1, applyGate2, currentHead, reconcile, listReviews,
};
