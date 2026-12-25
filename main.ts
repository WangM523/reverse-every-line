import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = readdirSync(input)[0];
const lines = readFileSync(input + '/' + file, 'utf8').split('\n');
lines.at(-1) || lines.pop();
writeFileSync(output + '/' + file.slice(0, -3) + '.out', lines.map((line) => [...line].reverse().join('') + '\n').join(''));
