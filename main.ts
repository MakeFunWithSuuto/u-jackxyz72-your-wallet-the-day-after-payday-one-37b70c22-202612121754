import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_PATH = process.env.ENTRY_PATH ?? "/output/entry.txt";
const LINE =
  "Payday had you calling me rich for 14 hours. Then came the $200 wedding envelope, a $64 Steam sale you called research, and the $12.99 meditation app you pay to stay calm about exactly this.";

mkdirSync(dirname(ENTRY_PATH), { recursive: true });
writeFileSync(ENTRY_PATH, LINE, "utf8");
