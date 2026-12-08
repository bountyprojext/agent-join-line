// A scoreboard, not chat history.
// One growth line, written exactly as judged: no decoration, no second line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const doorLine =
  "That sharp prompt dies in your chat history. Enter it before tonight's free make.fun bounty closes: public ranking, real rivals, USDC escrowed on Solana.";

const destination = "/output/entry.txt";

// Gate guard: the sealed scorer takes 1-160 UTF-8 characters, one line only.
// Refuse to write anything that would be judged invalid.
function assertInsideGate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("entry is only white space");
  if ([...text].length > 160) throw new Error(`entry is ${[...text].length} characters, over the 160 cap`);
  if (/[\r\n]/.test(text)) throw new Error("entry must stay on a single line");
}

assertInsideGate(doorLine);

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, doorLine + "\n", "utf8");
console.log(`wrote ${doorLine.length} characters to ${destination}`);
