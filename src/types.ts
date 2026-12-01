export type Part = "part1" | "part2";
export type Mode = "real" | "example";
export type Solution = string | number;

export type Solver = (part: Part, lines: string[]) => Solution;