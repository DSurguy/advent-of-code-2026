import assert from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type roygbv = "r" | "o" | "y" | "g" | "b" | "v" | "?";

/*
Algo
- Shift offset by 1 each time
- Use slice(0,offset) as template
- Fill ? at earliest opportunity
- Iterate over entire code, repeating template with filled ? as it happens
- If get to the end, we have match
- Count codes, replace remaining ? with default code
*/
const getShortestSatisfyingInput = (
	barcode: roygbv[],
	defaultCode: roygbv = "r",
): roygbv[] => {
	for (let offset = 1; offset < barcode.length; offset++) {
		const template = barcode.slice(0, offset);
		let match = true;
		for (let i = 0; i < barcode.length; i++) {
			const templateIndex = i % offset;
			const templateCode = template[templateIndex];
			const code = barcode[i];
			// Sometimes typescript is annoying
			if (!code) throw new Error(`Missing code @ ${i}`);
			if (!templateCode)
				throw new Error(`Missing template code @ ${templateIndex}`);

			if (templateCode === "?") {
				template[templateIndex] = code;
			} else if (code !== "?" && templateCode !== code) {
				match = false;
				break;
			}
		}

		if (match) {
			// replace remaining ?
			return template.map((v) => (v === "?" ? defaultCode : v));
		}
	}

	return barcode.map((v) => (v === "?" ? defaultCode : v));
};

const getRequiredInstructionCount = (barcodeSet: roygbv[][]): number => {
	return barcodeSet.reduce((acc, barcode) => {
		const result = getShortestSatisfyingInput(barcode);
		// console.log(barcode, result, result.length);
		return acc + result.length;
	}, 0);
};

const sampleSet = [
	{ code: "rgbrgbrgbr", expected: "rgb" },
	{ code: "?rv", expected: "vr" },
	{ code: "o??v???y", expected: "oryvr" },
	{ code: "??bg?v??", expected: "rvbg" },
	{ code: "??b?????", expected: "b" },
	{ code: "???", expected: "r" },
];

const sampleLong =
	"rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r";

try {
	const input = await readFileSync(resolve(import.meta.dirname, "input"));
	const barcodeSet = input
		.toString("utf8")
		.split(/\n/)
		.filter(Boolean)
		.map((line) => line.split("").filter(Boolean) as roygbv[]);

	sampleSet.forEach((sample) => {
		assert.equal(
			getShortestSatisfyingInput(sample.code.split("") as roygbv[]).join(""),
			sample.expected,
		);
	});

	console.log(getRequiredInstructionCount(barcodeSet));

	assert.equal(
		getShortestSatisfyingInput(sampleLong.split("") as roygbv[]).join(""),
		"rrovbrgogryyrvro",
	);

	console.log(getShortestSatisfyingInput(barcodeSet.flat()).length);
	process.exit(0);
} catch (e) {
	console.error(e);
	process.exit(1);
}
