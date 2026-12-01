# Advent of Code 2026

Run a solver from the repository root with a day number and a required part:

```sh
npm run solve -- 1 -p 1
npm run solve -- 1 --example -p 2
```

`--real` is the default input mode. Solvers belong in `src/days/day{day}.ts`
and must export a `solve(part, lines)` function compatible with `Solver` in
`src/types.ts`; the `part` value is `"part1"` or `"part2"`. Inputs belong in
`inputs/day{day}.txt` and `inputs/day{day}.example.txt`. Optional per-part
inputs use `inputs/day{day}.part{1|2}.txt` and
`inputs/day{day}.part{1|2}.example.txt`; when present, these override the
shared input for that part.

Run `npm run typecheck` to check the TypeScript types.
