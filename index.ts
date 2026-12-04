import { spawn } from "node:child_process";
import { resolve, sep } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
	args: process.argv,
	strict: false,
	options: {
		year: {
			type: "string",
			short: "y",
			default: "2026",
		},
		day: {
			type: "string",
			short: "d",
			default: "1",
		},
	},
});

const watch = spawn(
	"nub",
	[
		"watch",
		[
			resolve(import.meta.dirname),
			"src",
			values.year,
			values.day,
			"index.ts",
		].join(sep),
	],
	{
		env: {
			...process.env,
			FORCE_COLOR: "1",
		},
	},
);

watch.stdout.on("data", (data) => {
	process.stdout.write(data);
});

watch.stderr.on("data", (data) => {
	process.stderr.write(data);
});

watch.on("close", (code) => {
	console.log(`child process exited with code ${code}`);
});
