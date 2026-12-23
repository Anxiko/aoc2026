import { inspect } from "node:util";
import { Coord } from "./coord";

export type Row<T> = T[];

export type GridEntry<T> = {
	coord: Coord;
	value: T;
};

export class Grid<T> {
	constructor(
		readonly width: number,
		readonly height: number,
		private readonly rows: Row<T>[],
	) {}

	static fromRows<T>(rows: Row<T>[]): Grid<T> {
		const height = rows.length;
		const width = rows.at(0)?.length ?? 0;

		return new Grid(width, height, rows);
	}

	getRow(row: number): Row<T> {
		return this.rows[row]?.slice() ?? [];
	}

	getRows(): Row<T>[] {
		return this.rows.map((row) => row.slice());
	}

	getCell(coord: Coord): T | undefined {
		return this.rows[coord.y]?.[coord.x];
	}

	*entries(): IterableIterator<GridEntry<T>> {
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				yield { coord: new Coord(x, y), value: this.rows[y][x] };
			}
		}
	}

	mapCells<U>(mapper: (cell: T) => U): Grid<U> {
		const mappedRows = this.getRows().map((row) => row.map(mapper));
		return Grid.fromRows(mappedRows);
	}

	mapEntries<U>(mapper: (gridEntry: GridEntry<T>) => U): Grid<U> {
		const rows = this.getRows().map((row, y) => {
			return row.map((value, x) => mapper({ coord: new Coord(x, y), value }));
		});

		return Grid.fromRows(rows);
	}

	[inspect.custom](): string {
		return this.rows
			.map((row) => row.map((cell) => String(cell)).join(""))
			.join("\n");
	}
}
