# Log Secret Redactor

![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)
![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/anjayammar74-ship-it/makefun-u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/anjayammar74-ship-it/makefun-u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/reward.svg)

Bounty: [Fastest Log Secret Redactor on make.fun](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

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
