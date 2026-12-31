import type { Part, Solver } from "../types";

const WILDCARD = "?";

type Instruction = string;
type Program = Instruction[];
type PositionPair = [number, Instruction];

const parse = (lines: string[]): Program[] => {
	return lines.map((line) => [...line]);
};

const programPositionPairs = (program: Program): PositionPair[] => {
	return program
		.map((instruction, index) => [index, instruction] satisfies PositionPair)
		.filter((pair) => pair[1] !== WILDCARD);
};

const attemptProgramPeriod = (
	positionPairs: PositionPair[],
	period: number,
): boolean => {
	const assignedPositions: Map<number, Instruction> = new Map();

	for (const positionPair of positionPairs) {
		const [index, character] = positionPair;
		const position = index % period;

		const existing = assignedPositions.get(position);
		if (existing == null) {
			// Free, so assign it
			assignedPositions.set(position, character);
		} else if (existing !== character) {
			// Already occupied by something else, incompatible period
			return false;
		}
	}

	return true;
};

const findShortestPeriod = (program: Program): number => {
	const positionPairs = programPositionPairs(program);

	for (let period = 1; period <= program.length; period++) {
		if (attemptProgramPeriod(positionPairs, period)) {
			return period;
		}
	}
	throw new Error("Found no valid program period");
};

const combinePrograms = (programs: Program[]): Program => {
	return programs.flat();
};

export const solve: Solver = (part: Part, lines: string[]) => {
	const programs = parse(lines);

	switch (part) {
		case "part1": {
			return programs.map(findShortestPeriod).reduce((l, r) => l + r, 0);
		}
		case "part2": {
			const combinedProgram = combinePrograms(programs);
			return findShortestPeriod(combinedProgram);
		}
	}
};
