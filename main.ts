import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Fastest log secret redactor: three ordered regex replacements, nothing else.
// Order matters: tokens first (a token inside an email is masked before the
// email pattern can see it), then emails, then 16-digit cards.
// latin1 decode/encode round-trips every byte exactly, so non-ASCII / UTF-8
// sequences and all other non-sensitive characters pass through untouched.
// Cheap guards skip a replace when its trigger character is absent
// ('_' for tokens, '@' for emails); the card pass always runs since logs
// are digit-dense anyway and a digit guard would rarely save anything.
const KEY = /(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

function redact(s: string): string {
  if (s.includes('_')) s = s.replace(KEY, '[KEY]');
  if (s.includes('@')) s = s.replace(EMAIL, '[EMAIL]');
  return s.replace(CARD, '[CARD]');
}

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

let files: string[] = [];
try {
  files = readdirSync(inDir).filter((f) => f.endsWith('.in'));
} catch {
  files = [];
}

if (files.length === 0) {
  // Fallback for sample checks: stdin -> stdout.
  writeFileSync(1, redact(readFileSync(0, 'latin1')), 'latin1');
} else {
  for (const f of files) {
    const text = readFileSync(inDir + '/' + f, 'latin1');
    writeFileSync(outDir + '/' + f.slice(0, -3) + '.out', redact(text), 'latin1');
  }
}
