// Fastest Bulk IBAN Checksum Validator (Node).
// One candidate per input line -> "<CC> VALID" / "<CC> INVALID"
// ("XX INVALID" when fewer than 2 leading ASCII letters).
// Spaces are stripped and the line uppercased first; validity is
// length 15..34, /^[A-Z]{2}\d{2}[A-Z0-9]+$/, and ISO 13616 mod-97 == 1
// with the first four characters moved to the end.
// Harness mode: /input/<id>.in -> /output/<id>.out. Local: stdin -> stdout.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

function check(raw: string): string {
  const t = raw.replace(/[ \t]/g, '').toUpperCase();
  const a = t.charCodeAt(0);
  const b = t.charCodeAt(1);
  const letters =
    a >= 65 && a <= 90 && b >= 65 && b <= 90;
  const cc = letters ? t.slice(0, 2) : 'XX';
  if (!letters || t.length < 15 || t.length > 34) return cc + ' INVALID';
  const c = t.charCodeAt(2);
  const d = t.charCodeAt(3);
  if (c < 48 || c > 57 || d < 48 || d > 57) return cc + ' INVALID';
  let rem = 0;
  for (let i = 4; i < t.length + 4; i++) {
    const ch = t.charCodeAt(i % t.length);
    if (ch >= 48 && ch <= 57) rem = (rem * 10 + ch - 48) % 97;
    else if (ch >= 65 && ch <= 90) rem = (rem * 100 + ch - 55) % 97;
    else return cc + ' INVALID';
  }
  return cc + (rem === 1 ? ' VALID' : ' INVALID');
}

function solve(text: string): string {
  const lines = text.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const out = new Array<string>(lines.length);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].endsWith('\r') ? lines[i].slice(0, -1) : lines[i];
    out[i] = check(line);
  }
  return out.length ? out.join('\n') + '\n' : '';
}

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
let files: string[] = [];
try {
  files = readdirSync(inDir).filter((f) => f.endsWith('.in')).sort();
} catch {
  files = [];
}
if (files.length) {
  mkdirSync(outDir, { recursive: true });
  for (const f of files) {
    writeFileSync(`${outDir}/${f.slice(0, -3)}.out`, solve(readFileSync(`${inDir}/${f}`, 'utf8')));
  }
} else {
  process.stdout.write(solve(readFileSync(0, 'utf8')));
}
