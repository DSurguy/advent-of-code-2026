import assert from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { part1, part2 } from "./samples.ts";
import type { Cell, Square } from "./types.d.ts";

export function findSquares(rows: Cell[][]): Square[] {
	// from each top-left candidate, find the top-right corners and chain to bottom-right and bottom-left
	const squares: Square[] = [];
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
	return squares;
}

export function findRotatedSquares(rows: Cell[][]): Square[] {
	// from each top-left candidate, find the top-right corners and chain to bottom-right and bottom-left
	// The only difference is we now search a quadrant to find the top-right corner
	const squares: Square[] = [];
	for (let y = 0; y < rows.length; y++) {
		const row = rows[y];
		if (!row) throw new Error(`Missing row @ ${y}`);
		for (let x = 0; x < row.length; x++) {
			if (row[x] === "#") {
				for (let xx = x + 1; xx < row.length; xx++) {
					for (let yy = y; yy <= y + row.length - (row.length - x); yy++) {
						if (rows[yy]?.[xx] === "#") {
							const xDiff = xx - x;
							const yDiff = yy - y;
							const xxx = xx - yDiff;
							const yyy = yy + xDiff;
							const xxxx = xxx - xDiff;
							const yyyy = yyy - yDiff;
							if (rows[yyy]?.[xxx] === "#" && rows[yyyy]?.[xxxx] === "#") {
								squares.push([
									[x, y],
									[xx, yy],
									[xxx, yyy],
									[xxxx, yyyy],
								]);
							}
						}
					}
				}
			}
		}
	}
	return squares;
}

const inputToGrid = (input: string | Buffer) =>
	input
		.toString("utf8")
		.split(/\n/)
		.map((line) => line.split("") as Cell[]);

if (import.meta.main) {
	try {
		const input = await readFileSync(resolve(import.meta.dirname, "input"));
		const rows = inputToGrid(input);

		for (const [grid, expected] of part1) {
			assert.equal(
				findSquares(inputToGrid(grid)).length,
				expected,
				(actual, _expected) => {
					const message = `Recieved: ${actual} Expected: ${_expected}`;
					console.log(grid, `\n${message}`);
					return message;
				},
			);
		}

		console.log(findSquares(rows).length);

		for (const [grid, expected] of part2) {
			assert.equal(
				findRotatedSquares(inputToGrid(grid)).length,
				expected,
				(actual, _expected) => {
					const message = `Recieved: ${actual} Expected: ${_expected}`;
					console.log(grid, `\n${message}`);
					return message;
				},
			);
		}
		console.log(findRotatedSquares(rows).length);
		process.exit(0);
	} catch (e) {
		console.error(e);
		process.exit(1);
	}
}
