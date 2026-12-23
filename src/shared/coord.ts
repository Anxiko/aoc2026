export class Coord {
	constructor(
		public readonly x: number,
		public readonly y: number,
	) {}

	neg(): Coord {
		return new Coord(-this.x, -this.y);
	}

	add(other: Coord): Coord {
		return new Coord(this.x + other.x, this.y + other.y);
	}

	sub(other: Coord): Coord {
		return this.add(other.neg());
	}

	magnitude(): number {
		return Math.hypot(this.x, this.y);
	}

	equals(other: Coord): boolean {
		return this.x === other.x && this.y === other.y;
	}
}
