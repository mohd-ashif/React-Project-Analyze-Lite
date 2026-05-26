import chalk from "chalk";
import { ProjectAnalysis } from "../types/analysis.types";

export function consoleReporter(data: ProjectAnalysis) {
  console.log(chalk.green("\n===== React Project Analysis =====\n"));

  console.log(`Total Files: ${data.totalFiles}`);
  console.log(`React Components: ${data.reactComponents}`);
  console.log(`Hooks: ${data.hooks}`);
  console.log(`useState Count: ${data.useStateCount}`);
  console.log(`useEffect Count: ${data.useEffectCount}`);
  console.log(`Redux Detected: ${data.reduxDetected}`);
  console.log(`Context API Detected: ${data.contextApiDetected}`);
  console.log(`TypeScript Detected: ${data.typescriptDetected}`);
}
