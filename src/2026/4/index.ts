import { readFileSync } from "node:fs";
import { resolve } from "node:path";

try {
	const input = await readFileSync(resolve(import.meta.dirname, "input"));
	process.exit(0);
} catch (e) {
	console.error(e);
	process.exit(1);
}
