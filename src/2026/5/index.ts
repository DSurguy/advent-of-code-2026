import assert from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const append = (current: string, value: string) => {
	return current === "0" ? value : current + value;
};
const multiply = (current: string, value: string) => {
	return (Number(current) * Number(value)).toString();
};
const divide = (current: string, value: string) => {
	return Math.floor(Number(current) / Number(value)).toString();
};
const replace = (current: string, from: string, to: string) => {
	return current.replaceAll(from, to);
};
const toOctal = (current: string) => {
	return Number(current).toString(8);
};
const backspace = (current: string): string =>
	current.substring(0, current.length - 1) || "0";

type ButtonAction = (value: string) => string;
const buttonToAction = (button: string): ButtonAction => {
	if (/^\d+$/.test(button)) return (current) => append(current, button);
	if (/^\*\d+$/.test(button))
		return (current) => multiply(current, button.substring(1));
	if (/^\/\d+$/.test(button))
		return (current) => divide(current, button.substring(1));
	if (/^\d+->\d+$/.test(button)) {
		const [from, to] = button.split("->") as [string, string];
		return (current) => replace(current, from, to);
	}
	if (button === "oct") return (current) => toOctal(current);
	if (button === "bksp") return (current) => backspace(current);
	throw new Error(`Unrecognized button: ${button}`);
};

const getPossibleNumbers = (buttons: string[]): Set<number> => {
	const possibleValues = new Set<number>();
	for (let i = 0; i < buttons.length; i++) {
		const first = buttons[i];
		if (!first) throw new Error(`Missing button at ${i}`);
		for (let ii = 0; ii < buttons.length; ii++) {
			const second = buttons[ii];
			if (!second) throw new Error(`Missing button at ${ii}`);
			for (let iii = 0; iii < buttons.length; iii++) {
				const third = buttons[iii];
				if (!third) throw new Error(`Missing button at ${iii}`);
				let value = "0";
				// if (first === "9" && second === "/2" && third === "*9") debugger;
				value = buttonToAction(first)(value);
				// if (Number.isNaN(Number(value))) debugger;
				value = buttonToAction(second)(value);
				// if (Number.isNaN(Number(value))) debugger;
				value = buttonToAction(third)(value);
				// if (Number.isNaN(Number(value))) debugger;
				possibleValues.add(Number(value));
			}
		}
	}
	return possibleValues;
};

const sample = `[9] [*9] [/2] [1->9] [oct] [bksp]`;
const sampleSet = new Set<number>([
	0, 1, 2, 4, 5, 8, 9, 11, 13, 36, 40, 49, 81, 89, 99, 119, 121, 143, 729, 819,
	891, 999,
]);

try {
	const input = await readFileSync(resolve(import.meta.dirname, "input"));
	const inputButtons = input
		.toString("utf8")
		.split(" ")
		.map((v) => v.replace(/[\[\]]/g, ""))
		.filter(Boolean);
	const sampleButtons = sample
		.split(" ")
		.map((v) => v.replace(/[\[\]]/g, ""))
		.filter(Boolean);

	const possibleSampleValues = getPossibleNumbers(sampleButtons);
	const diff = sampleSet.symmetricDifference(possibleSampleValues);
	assert.equal(diff.size, 0);
	assert.equal(
		possibleSampleValues
			.values()
			.toArray()
			.reduce((acc, v) => acc + v, 0),
		4268,
	);

	console.log(
		getPossibleNumbers(inputButtons)
			.values()
			.toArray()
			.reduce((acc, v) => acc + v, 0),
	);
	process.exit(0);
} catch (e) {
	console.error(e);
	process.exit(1);
}
