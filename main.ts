// Balanced brackets checker (make.fun): for each input line, write
// "true" when its (), [] and {} brackets are balanced and properly
// nested, otherwise "false". Every other character is ignored.
// Node 22, standard library only, offline.
//
// Grader harness: reads the single <id>.in file in MAKEFUN_INPUT_DIR
// (default /input) and writes <id>.out in MAKEFUN_OUTPUT_DIR
// (default /output). Local fallbacks: `node main.ts <file>` writes to
// stdout; with no argument it reads stdin.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const OPEN = new Set(["(", "[", "{"]);
const CLOSE: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

function balanced(line: string): boolean {
  const stack: string[] = [];
  for (const ch of line) {
    if (OPEN.has(ch)) stack.push(ch);
    else if (ch in CLOSE) {
      if (stack.pop() !== CLOSE[ch]) return false;
    }
  }
  return stack.length === 0;
}

function solve(text: string): string {
  if (text === "") return "";
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop(); // trailing newline
  return lines.map((l) => (balanced(l) ? "true" : "false")).join("\n") + "\n";
}

let input: string;
let outputPath: string | null = null;
const arg = process.argv[2];
if (arg && arg !== "-") {
  input = readFileSync(arg, "utf8");
} else if (arg === "-") {
  input = readFileSync(0, "utf8");
} else {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    const file = readdirSync(inDir).find((f) => f.endsWith(".in"));
    if (!file) throw new Error("no .in file");
    input = readFileSync(`${inDir}/${file}`, "utf8");
    outputPath = `${outDir}/${file.slice(0, -3)}.out`;
  } catch {
    input = readFileSync(0, "utf8");
  }
}

const result = solve(input);
if (outputPath) writeFileSync(outputPath, result);
else process.stdout.write(result);
