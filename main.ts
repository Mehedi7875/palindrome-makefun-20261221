// Longest palindromic substring length per stdin line.
// Manacher's algorithm, O(n) per line, over the raw bytes of each line
// (identical to character length for ASCII; no decoding surprises).
// Empty line -> 0. A trailing newline does not add an extra line.
import { readFileSync } from "fs";

const data = readFileSync(0); // all of stdin as a Buffer

function longestPalindromeLength(s, start, end) {
  // s[start..end) ; odd radii d1[i] = radius count centered at i,
  // even radii d2[i] = radius centered between i-1 and i.
  const n = end - start;
  if (n === 0) return 0;
  let best = 1;

  const d1 = new Int32Array(n);
  let l = 0, r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 && i + k < n &&
      s[start + i - k] === s[start + i + k]
    ) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
  }

  const d2 = new Int32Array(n);
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 && i + k < n &&
      s[start + i - k - 1] === s[start + i + k]
    ) k++;
    d2[i] = k--;
    if (i + k > r) { l = i - k - 1; r = i + k; }
    const len = 2 * d2[i];
    if (len > best) best = len;
  }

  return best;
}

const out = [];
let lineStart = 0;
for (let i = 0; i <= data.length; i++) {
  if (i === data.length || data[i] === 0x0a) {
    // At EOF, only emit a final line if there are bytes after the last
    // newline (so a trailing newline adds no extra empty line, and
    // completely empty input produces no output).
    if (i === data.length && lineStart === data.length) break;
    let lineEnd = i;
    if (lineEnd > lineStart && data[lineEnd - 1] === 0x0d) lineEnd--; // CRLF
    out.push(longestPalindromeLength(data, lineStart, lineEnd));
    lineStart = i + 1;
  }
}

if (out.length > 0) process.stdout.write(out.join("\n") + "\n");
