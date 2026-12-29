import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["import", "jsdoc", "node", "oxc", "promise", "typescript", "unicorn", "vitest"],
  categories: {
    correctness: "error",
    suspicious: "error",
    perf: "error",
  },
  options: {
    denyWarnings: true,
    reportUnusedDisableDirectives: "error",
    typeAware: true,
    typeCheck: true,
  },
});
