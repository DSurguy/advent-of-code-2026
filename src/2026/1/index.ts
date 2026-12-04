import { readFileSync } from "node:fs";
import { resolve } from "node:path";

try {
  const input = await readFileSync(resolve(import.meta.dirname, 'input'))
  const ids = input.toString('utf8').split(/\n/).filter(Boolean).map(Number);
  const idMap = new Map<number, number>();
  ids.forEach(id => {
    idMap.set(id, (idMap.get(id) || 0) + 1)
  })
  const sorted = idMap.entries().toArray().sort((a,b) => b[1] - a[1]).map(v => v[0])
  const topThree = Number(sorted[0]) * Number(sorted[1]) * Number(sorted[2]);
  const bottomThree = Number(sorted.at(-1)) * Number(sorted.at(-2)) * Number(sorted.at(-3));
  console.log(topThree, bottomThree);
  process.exit(0);
} catch (e) {
  console.error(e);
  process.exit(1);
}