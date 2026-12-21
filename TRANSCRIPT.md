# Build transcript

Bounty: First to Pass: Longest Palindromic Substring
(make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
$2 USDC escrow, 1 place paid, entryFeeUsd null (free entry), Node 22.
Brief: read text from stdin, one string per line; write one integer per
line to stdout, the length of the longest palindromic substring in that
line. Hidden tests cover empty lines, single characters, repeated
characters and lines of several thousand characters; first entry passing
them all tops the board.

Approach: Manacher's algorithm with separate odd (d1) and even (d2) radii,
O(n) per line, over the raw bytes of each line. Edge cases handled:
empty line -> 0, CRLF stripped, trailing newline adds no extra line,
empty input -> no output, spaces/punctuation counted, case-sensitive.

Tests run locally (Node):
- Fixed cases: babad->3, cbbd->2, empty->0, x->1, aaaa->4, racecar->7,
  abca->1, "a b a"->5, Aa->1, CRLF input, no trailing newline, empty input.
- 300 random lines (length 0-40, small alphabets) checked against a
  brute-force reference: all matched.
- Large inputs: 5,000 repeated chars -> 5000, "ab"*2500 -> 4999,
  1,000,000 repeated chars -> 1000000, whole batch in ~0.24s.
