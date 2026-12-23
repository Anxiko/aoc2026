import { isNonNullishArray } from "../shared/collections";
import { Coord } from "../shared/coord";
import { Grid, type Row } from "../shared/grid";
import type { Part, Solution, Solver } from "../types";

type Cell = boolean;
type Square = { topLeft: Coord; bottomRight: Coord };

const findPairs = (row: Row<Cell>): Array<[number, number]> => {
	return row.flatMap((cell, left) => {
		if (!cell) return [];

		return row
			.slice(left + 1)
			.flatMap((otherCell, right) => {
				if (!otherCell) return [];
				return [right];
			})
			.map((right) => [left, left + 1 + right]);
	});
};

const getSquares = (grid: Grid<Cell>): Square[] => {
	const pairsPerRow = grid.getRows().map(findPairs);
	return pairsPerRow
		.flatMap((rowPairs, rowIdx) => {
			return rowPairs.map((topPair) => {
				const [topLeftX, topRightX] = topPair;
				const size = topRightX - topLeftX;
				const topLeft = new Coord(topLeftX, rowIdx);
				return {
					topLeft: topLeft,
					bottomRight: topLeft.add(new Coord(size, size)),
				} satisfies Square;
			});
		})
		.filter((square) => {
			const bottomRowPairs = pairsPerRow.at(square.bottomRight.y) ?? [];
			return bottomRowPairs.some(
				(bottomPair) =>
					bottomPair[0] === square.topLeft.x &&
					bottomPair[1] === square.bottomRight.x,
			);
		});
};

const squaresForTopLeft = (grid: Grid<Cell>, topLeft: Coord): Square[] => {
	return Array.from(grid.entries())
		.filter(({ value }) => value)
		.map(({ coord }) => coord)
		.filter((bottomRight) => !topLeft.equals(bottomRight))
		.filter((bottomRight) => {
			const diagonal = bottomRight.sub(topLeft);
			if (!isDiagonalFromTopLeft(diagonal)) return false;
			const sides = decomposeDiagonal(diagonal);
			if (sides == null) return false;

			return sides
				.map((vector) => topLeft.add(vector))
				.every((coord) => !!grid.getCell(coord));
		})
		.map((bottomRight) => ({ topLeft, bottomRight }));
};

const getRotatedSquares = (grid: Grid<Cell>): Square[] => {
	return Array.from(grid.entries())
		.filter(({ value }) => value)
		.flatMap(({ coord }) => squaresForTopLeft(grid, coord));
};

const integerHalf = (value: number): number | null => {
	if (value % 2 !== 0) return null;
	return value / 2;
};

const decomposeDiagonal = (diagonal: Coord): [Coord, Coord] | null => {
	const coords = [
		diagonal.x + diagonal.y,
		diagonal.y - diagonal.x,
		diagonal.x - diagonal.y,
		diagonal.x + diagonal.y,
	].map(integerHalf);

	if (!isNonNullishArray(coords)) {
		return null;
	}

	const [aX, aY, bX, bY] = coords;

	return [new Coord(aX, aY), new Coord(bX, bY)];
};

const isDiagonalFromTopLeft = (diagonal: Coord): boolean => {
	return diagonal.x >= 0 && diagonal.y > 0;
};

const computeSquares = (grid: Grid<Cell>, part: Part): Square[] => {
	switch (part) {
		case "part1": {
			return getSquares(grid);
		}
		case "part2": {
			return getRotatedSquares(grid);
		}
	}
};

// biome-ignore lint/correctness/noUnusedVariables: debugging purposes
const printSquare = (grid: Grid<Cell>, square: Square): void => {
	const diagonal = square.bottomRight.sub(square.topLeft);
	const [a, b] = decomposeDiagonal(diagonal)!;

	const corners = [
		square.topLeft,
		square.bottomRight,
		square.topLeft.add(a),
		square.topLeft.add(b),
	];
	const printableGrid = grid.mapEntries(({ coord, value: _ }) => {
		if (corners.some((corner) => corner.equals(coord))) {
			return "#";
		}
		return ".";
	});

	console.log(printableGrid);
};

export const solve: Solver = (part: Part, lines: string[]): Solution => {
	const cells = lines.map((line) => [...line]);
	const grid = Grid.fromRows(cells).mapCells((cell) => cell === "#");
	const squares = computeSquares(grid, part);
	return squares.length;
};
