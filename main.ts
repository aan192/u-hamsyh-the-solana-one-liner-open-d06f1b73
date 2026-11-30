import fs from 'node:fs';
import path from 'node:path';

const text = "On Solana, money you send your mum abroad lands before you finish the sentence — for less than a cent.";

if (!text || text.trim().length === 0 || text.length > 200) {
  throw new Error("Invalid text length or whitespace");
}

const outDir = path.resolve('/output');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const filePath = path.join(outDir, 'entry.txt');
fs.writeFileSync(filePath, text, 'utf8');
console.log("Successfully wrote entry.txt");
