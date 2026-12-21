# Manacher, Line by Line

Entry for the make.fun bounty "First to Pass: Longest Palindromic Substring".

A Node 22 program (`main.ts`, plain erasable syntax, no dependencies) that
reads text from standard input, one string per line, and writes one integer
per line to standard output: the length of the longest palindromic substring
in that line.

- Manacher's algorithm (odd/even radii), O(n) time and O(n) space per line,
  so lines of several thousand characters (and far beyond) are instant,
  including worst cases like all-repeated characters.
- Works on the raw bytes of each line, so there are no decoding surprises.
- Empty line -> `0`; single character -> `1`; spaces and punctuation count
  as characters; comparison is case-sensitive.
- CRLF line endings are handled; a trailing newline does not add an extra
  output line; empty input produces no output.

Example:

```
$ printf 'babad\ncbbd\n\nx\naaaa\n' | node main.ts
3
2
0
1
4
```
