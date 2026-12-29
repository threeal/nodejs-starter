#!/usr/bin/env node

import yargs from "yargs";
import { hideBin } from "yargs/helpers";

import packageJson from "../package.json" with { type: "json" };
import { fibonacciSequence } from "./fibonacci.js";

await yargs(hideBin(process.argv))
  .scriptName("bonacci")
  .version(packageJson.version)
  .command(
    "$0 <n>",
    "Generate a Fibonacci sequence up to the given number of terms",
    (y) =>
      y.positional("n", {
        type: "number",
        demandOption: true,
        describe: "The number of terms",
      }),
    (argv) => {
      const sequence = fibonacciSequence(argv.n);
      process.stdout.write(`${sequence.join(" ")}\n`);
    },
  )
  .strict()
  .parse();
