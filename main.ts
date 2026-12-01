import fs from 'node:fs';
import path from 'node:path';

function getMessage(): string {
  const line = "On Solana, money you send your mum abroad lands before you finish the sentence — for less than a cent.";
  if (line.length > 200) {
    throw new Error("Too long");
  }
  return line;
}

const msg = getMessage();
const outDir = path.resolve('/output');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}
fs.writeFileSync(path.join(outDir, 'entry.txt'), msg, 'utf8');

const readBack = fs.readFileSync(path.join(outDir, 'entry.txt'), 'utf8');
if (readBack !== msg) {
  throw new Error("Read-back verification failed");
}

console.log(msg);
