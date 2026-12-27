import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["jsdoc", "oxc", "typescript", "unicorn", "vitest"],
  categories: {
    correctness: "error",
    suspicious: "error",
  },
  options: {
    denyWarnings: true,
    typeAware: true,
  },
});
