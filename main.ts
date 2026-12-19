// Fastest Log Secret Redactor — three ordered passes, byte-preserving.
// Patterns are pure ASCII and non-ASCII never occurs inside a match, so
// decoding as latin1 (one char per byte) gives identical matches and
// boundaries to UTF-8 decoding while writing every other byte back
// exactly as it arrived (CR, missing final LF, multi-byte sequences).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const id = readdirSync('/input')[0].slice(0, -3);
const text = readFileSync('/input/' + id + '.in').toString('latin1');

// Email pass, anchored on '@' instead of trying the pattern at every
// word: for each '@' in order, the local part is the maximal run of
// local characters before it and the domain ends at the rightmost dot
// (with at least one domain character before it) followed by two or
// more letters, extended over the whole letter run. That is exactly
// the leftmost, greedy match of /[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/
// resuming after each match; a failed '@' can never match with a
// shorter local part because the domain does not depend on it.
const LOCAL = new Uint8Array(256);
const DOMAIN = new Uint8Array(256);
const LETTER = new Uint8Array(256);
for (let c = 48; c <= 57; c++) LOCAL[c] = DOMAIN[c] = 1;
for (let c = 65; c <= 90; c++) LOCAL[c] = DOMAIN[c] = LETTER[c] = 1;
for (let c = 97; c <= 122; c++) LOCAL[c] = DOMAIN[c] = LETTER[c] = 1;
for (const ch of '._%+-') LOCAL[ch.charCodeAt(0)] = 1;
LOCAL[95] = 1;
DOMAIN[45] = DOMAIN[46] = 1;

function maskEmails(s) {
  const parts = [];
  let resume = 0;
  let at = s.indexOf('@');
  while (at !== -1) {
    let start = at;
    while (start > resume && LOCAL[s.charCodeAt(start - 1)]) start--;
    let end = -1;
    if (start < at) {
      let dot = -1;
      let i = at + 1;
      while (i < s.length && DOMAIN[s.charCodeAt(i)]) {
        if (s.charCodeAt(i) === 46 && i >= at + 2 &&
            LETTER[s.charCodeAt(i + 1)] && LETTER[s.charCodeAt(i + 2)]) {
          dot = i;
        }
        i++;
      }
      if (dot !== -1) {
        end = dot + 3;
        while (end < s.length && LETTER[s.charCodeAt(end)]) end++;
      }
    }
    if (end === -1) {
      at = s.indexOf('@', at + 1);
    } else {
      parts.push(s.slice(resume, start), '[EMAIL]');
      resume = end;
      at = s.indexOf('@', end);
    }
  }
  if (parts.length === 0) return s;
  parts.push(s.slice(resume));
  return parts.join('');
}

const out = maskEmails(
  text.replace(/[sp]k_[\w-]{12,}|mfk_[\w-]{12,}/g, '[KEY]'),
).replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');

writeFileSync('/output/' + id + '.out', out, 'latin1');
