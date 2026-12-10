// A forecast of AI agents using Bitcoin Lightning to pay for APIs in 2027.
// The measurable claim is three independent marketplaces documenting payments.
// Dollar pricing and spending limits keep Bitcoin's role focused on settlement.
// The program validates and writes the prediction without a trailing newline.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE = "I give it 60%: by end-2027, at least three independent API marketplaces will document AI agents paying over Bitcoin Lightning, with both prices and agent spending limits set in dollars.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (line !== line.trim()) throw new Error("entry must not start or end with whitespace");
  if (/[\u0000-\u001f]/.test(line)) throw new Error("entry must not contain control characters");
  if (line.length > 200) throw new Error(`entry is ${line.length} chars, over the 200-char cap`);
  if (line.includes("\n")) throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, LINE, "utf8");
if (fs.readFileSync(target, "utf8") !== LINE) throw new Error("Written entry does not match the validated line.");
console.log(`wrote ${LINE.length} chars to ${target}`);
console.log(LINE);
