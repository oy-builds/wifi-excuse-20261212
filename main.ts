import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "That blinking red light wasn't an error, it was me blinking back tears — 47 devices, a smart fridge, and your neighbour's microwave share my 2.4GHz, yet I'm the one you reboot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
