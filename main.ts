import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const [name] = readdirSync(input);
const rows = readFileSync(input + '/' + name, 'utf8').split('\n');
rows.at(-1) || rows.pop();
writeFileSync(output + '/' + name.slice(0, -3) + '.out', rows.map((row) => [...row].reverse().join('') + '\n').join(''));
