import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type roygbv = "r" | "o" | "y" | "g" | "b" | "v";

const legend: Record<roygbv, number> = {
	r: 0,
	o: 1,
	y: 2,
	g: 3,
	b: 4,
	v: 5,
};

function getDistance(instructions: roygbv[]): number {
	let distance = 0;
	let current = 0;
	instructions.forEach((instruction) => {
		const next = legend[instruction];
		if (next > current) {
			distance += next - current;
		} else {
			distance += 6 - (current - next);
		}
		current = next;
	});
	return distance;
}

try {
	const input = await readFileSync(resolve(import.meta.dirname, "input"));
	const instructions = input.toString("utf8").split("") as roygbv[];
	const maxInstructions = instructions.toSorted((a, b) => {
		if (a === "r" && b === "r") return 0;
		else if (a === "r") return -1;
		else if (b === "r") return 1;
		return legend[b] - legend[a];
	});

	console.log(getDistance(instructions), getDistance(maxInstructions));
	process.exit(0);
} catch (e) {
	console.error(e);
	process.exit(1);
}
