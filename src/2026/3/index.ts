import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type cell = "." | "#";
type point = [x: number, y: number];

try {
	const input = await readFileSync(resolve(import.meta.dirname, "input"));
	const rows = input
		.toString("utf8")
		.split(/\n/)
		.map((line) => line.split("") as cell[]);

	// from each top-left candidate, find the top-right corners and chain to bottom-right and bottom-left
	const squares: [point, point, point, point][] = [];
	for (let y = 0; y < rows.length; y++) {
		const row = rows[y];
		if (!row) throw new Error(`Missing row @ ${y}`);
		for (let x = 0; x < row.length; x++) {
			if (row[x] === "#") {
				for (let xx = x + 1; xx < row.length; xx++) {
					if (row[xx] === "#") {
						const diff = xx - x;
						const yy = y + diff;
						if (rows[yy]?.[xx] === "#" && rows[yy]?.[x] === "#") {
							squares.push([
								[x, y],
								[xx, y],
								[xx, yy],
								[x, yy],
							]);
						}
					}
				}
			}
		}
	}

	console.log(squares.length);
	process.exit(0);
} catch (e) {
	console.error(e);
	process.exit(1);
}
