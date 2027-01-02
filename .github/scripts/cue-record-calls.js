// The calls latin-cue-record.yml logs from a comment: real ^^^ cues only, as the
// cue parser reads them (owner's ruling December 2026). A Latin word anywhere else in
// a comment, like "probatio" in a sentence, is not a call and is not logged.

const { parseComment, CARET } = require('./cue-parser.js');

// [{ call, navigo }] for each ^^^ cue in the comment; empty when there is none.
function recordedCalls(body, opts) {
  const o = opts || {};
  const parsed = parseComment(String(body || ''), {
    association: o.association,
    authorType: o.authorType,
    allowed: o.allowed,
  });
  return parsed.cues
    .filter((c) => c.sigil === CARET)
    .map((c) => ({ call: c.canonical, navigo: c.navigo }));
}

module.exports = { recordedCalls };
