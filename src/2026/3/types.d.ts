export type Cell = "." | "#";
export type Point = [x: number, y: number];
export type Square = [
	topLeft: Point,
	topRight: Point,
	bottomRight: Point,
	bottomLeft: Point,
];
export type Sample = [grid: string, expected: number];
