# Log Secret Redactor

Node entry (`main.ts`) for the make.fun "Fastest Log Secret Redactor:
Mask PII & Keys" bounty. Reads the single `/input/<id>.in` log and
writes `/output/<id>.out` with, in order, API keys replaced by
`[KEY]`, email addresses by `[EMAIL]`, and 16-digit card sequences
by `[CARD]`, leaving every other byte untouched.

The text is handled as latin1 (one char per byte): every pattern is
pure ASCII and non-ASCII never occurs inside a match, so matches and
word boundaries are identical to UTF-8 handling while CR LF endings,
a missing final newline, and multi-byte characters pass through
byte-for-byte. Keys and cards use the brief's regular expressions;
the email pass is anchored on `@` (maximal local run before it,
rightmost valid dot in the domain run after it), which reproduces
the leftmost greedy email match without trying the pattern at every
word in the log.
