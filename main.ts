// The Most Honest Warning Label for Humans — entrypoint.
// Writes the funniest, most painfully accurate one-line warning
// label that should come printed on the box of a human being
// (at most 180 characters) to /output/entry.txt.
// Competition: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// (make.fun, account @bangjacky). The label is assembled from
// beats below, so the charging spec, the operating ban and the
// warranty clause stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The warning label, beat by beat: the nightly charging spec
// first, then the operating ban, then the warranty clause.
const PARTS = [
  "WARNING: Requires eight hours of charging nightly and still wakes up tired.",
  "Do not operate before coffee.",
  "Warranty void if feelings are hurt.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 180;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
