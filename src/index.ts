import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { parseArgs as parseNodeArgs } from "node:util";
import type { Mode, Part, Solver } from "./types";

type CliOptions = {
  day: number;
  mode: Mode;
  part: Part;
};

type SolverModule = {
  solve: Solver;
};

const loadModule = createRequire(__filename);

function parseArgs(args: readonly string[]): CliOptions {
  const { positionals, values } = parseNodeArgs({
    args: [...args],
    options: {
      real: { type: "boolean" },
      example: { type: "boolean" },
      part: { type: "string", short: "p" },
    },
    allowPositionals: true,
    strict: true,
  });

  if (positionals.length !== 1) {
    throw new Error("Specify exactly one day number (1-12).");
  }

  const dayArgument = positionals[0];
  if (!/^\d+$/.test(dayArgument)) {
    throw new Error("Day must be a decimal integer.");
  }
  const day = Number(dayArgument);
  if (day < 1 || day > 12) {
    throw new Error("Day must be a number from 1 to 12.");
  }

  if (values.real && values.example) {
    throw new Error("Specify only one of --real or --example.");
  }
  if (values.part !== "1" && values.part !== "2") {
    throw new Error("--part is required; choose 1 or 2.");
  }

  const mode: Mode = values.example ? "example" : "real";
  const part: Part = values.part === "1" ? "part1" : "part2";
  return { day, mode, part };
}

function isSolverModule(value: unknown): value is SolverModule {
  return (
    typeof value === "object" &&
    value !== null &&
    "solve" in value &&
    typeof value.solve === "function"
  );
}

function readLines(path: string): string[] {
  const contents = readFileSync(path, "utf8").replace(/\r?\n$/, "");
  return contents === "" ? [] : contents.split(/\r?\n/);
}

function run(args: readonly string[]): void {
  const { day, mode, part } = parseArgs(args);
  const solverPath = resolve(__dirname, "days", `day${day}.ts`);
  const inputsDirectory = resolve(__dirname, "..", "inputs");
  const modeSuffix = mode === "example" ? ".example" : "";
  const sharedInputPath = resolve(inputsDirectory, `day${day}${modeSuffix}.txt`);
  const partInputPath = resolve(
    inputsDirectory,
    `day${day}.${part}${modeSuffix}.txt`,
  );
  const inputPath = existsSync(partInputPath) ? partInputPath : sharedInputPath;

  if (!existsSync(solverPath)) {
    throw new Error(`Solver not found: ${solverPath}`);
  }
  if (!existsSync(inputPath)) {
    throw new Error(`Input file not found: ${inputPath}`);
  }

  const solverModule: unknown = loadModule(solverPath);
  if (!isSolverModule(solverModule)) {
    throw new Error(`Solver module must export a solve function: ${solverPath}`);
  }

  console.log(solverModule.solve(part, readLines(inputPath)));
}

try {
  run(process.argv.slice(2));
} catch (error: unknown) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}