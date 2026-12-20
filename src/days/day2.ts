import { countFrequencies } from "../shared/collections";
import type { Part, Solver } from "../types";

const PATTERN = "roygbv";

type Position = string;
type Move = string;
type Program = string[];
type Distance = number;

const toMoveKey = (start: string, end: string): Move => {
	return `${start}${end}`;
};

const calcMoveDistance = (pattern: string): Map<Move, number> => {
	const moveMapping: Map<Move, Distance> = new Map();

	for (const [startIdx, startChar] of [...pattern].entries()) {
		for (const [endIdx, endChar] of [...pattern].entries()) {
			const distance =
				endIdx > startIdx
					? endIdx - startIdx
					: pattern.length - (startIdx - endIdx);
			moveMapping.set(toMoveKey(startChar, endChar), distance);
		}
	}

	return moveMapping;
};

const parseInput = (lines: string[]): Program => {
	if (lines.length !== 1) {
		throw new Error("Expected a single input line");
	}

	const [line] = lines;

	return [...line];
};

const programDistance = (
	program: Program,
	moveMapping: Map<Move, Distance>,
): Distance => {
	let position = PATTERN.at(0)!;
	let totalDistance = 0;

	for (const checkpoint of program) {
		const moveDistance = moveMapping.get(toMoveKey(position, checkpoint));
		if (moveDistance == null) {
			throw new Error(
				`Could not find distance from ${position} to ${checkpoint}`,
			);
		}

		totalDistance += moveDistance;
		position = checkpoint;
	}

	return totalDistance;
};

const farthestTargets = (pattern: string, position: Position): Position[] => {
	const positionIdx = pattern.indexOf(position);
	if (positionIdx < 0) {
		throw new Error(`Could not find ${position} in ${pattern}`);
	}

	const left = [...pattern.slice(0, positionIdx)].toReversed();
	const right = [...pattern.slice(positionIdx+1)].toReversed();

	return [position].concat(left, right);
};

const farthestNextPosition = (
	pattern: string,
	programFrequencies: Map<Position, number>,
	position: Position,
): Position | null => {
	return (
		farthestTargets(pattern, position).find(
			(nextPosition) => (programFrequencies.get(nextPosition) ?? 0) > 0,
		) ?? null
	);
};

const longestDistance = (pattern: string, program: Program): number => {
	const moveDistance = calcMoveDistance(pattern);
	const programFrequencies = countFrequencies(program);

	let position = pattern.at(0)!;
	let distance = 0;

	while (true) {
		const nextPosition = farthestNextPosition(
			pattern,
			programFrequencies,
			position,
		);
		if (nextPosition == null) break;

		// Move to the next position
		distance += moveDistance.get(toMoveKey(position, nextPosition))!;
		position = nextPosition;

		// From the new position, repeat as many times as possible the last instruction
		const positionCount = programFrequencies.get(position)!;
		distance +=
			moveDistance.get(toMoveKey(position, position))! * (positionCount - 1);
		programFrequencies.delete(position);
	}

	return distance;
};

export const solve: Solver = (part: Part, lines: string[]) => {
	const moveDistances = calcMoveDistance(PATTERN);
	const program = parseInput(lines);

	switch (part) {
		case "part1":
			return programDistance(program, moveDistances);
		case "part2":
			return longestDistance(PATTERN, program);
	}
};
