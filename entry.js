// Funniest One-Line Excuse bounty entry; writes output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt.
const fs = require('node:fs');
const path = require('node:path');

const line = "The print is one line; the other 399 are so 'Hello, World!' arrives enterprise-ready, fully audited, and emotionally supported.";
const root = __dirname;
const configuredOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = configuredOutputDir ? configuredOutputDir : '/output';

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, line, { encoding: 'utf8' });
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath, 'utf8') === line) return;
    } catch (_) {}
    throw new Error(`Failed to write or verify ${filePath}`, { cause: writeError });
  }
}

try {
  fs.mkdirSync(path.join(root, 'output'), { recursive: true });
} catch (_) {}
writeOrVerify(path.join(root, 'output', 'entry.txt'));
writeOrVerify(path.join(outputDir, 'entry.txt'));
console.log(Array.from(line).length);
