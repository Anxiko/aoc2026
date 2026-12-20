import type { Part, Solver } from "../types";

type Id = number;

export const solve: Solver = (part: Part, lines: string[]) => {
  const idList = parseInput(lines);
  const frequencies = freq(idList);

  const sortedFrequencies =
    [...frequencies.entries()]
      .sort(([_left_key, left_freq], [_right_key, right_freq]) => right_freq - left_freq);

  const top3 = sortedFrequencies.slice(0, 3);
  const bottom3 = sortedFrequencies.slice(-3)

  switch (part) {
    case "part1":
      return calcProd(top3);
    case "part2":
      return calcProd(bottom3);
  }
}

const calcProd = (entries: Array<[number, number]>): number => {
  return entries.map(([id, _freq]) => id).reduce((acc, e) => acc * e);
}

const freq = (idList: number[]): Map<Id, number> => {
  const frequencies = new Map();

  idList.forEach((id) => {
    const count = frequencies.get(id) ?? 0;
    frequencies.set(id, count + 1);
  })

  return frequencies;
}

const parseInput = (lines: string[]): Id[] => {
  return lines.map(Number);
}