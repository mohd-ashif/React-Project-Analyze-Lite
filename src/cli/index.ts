import { scanFiles } from "../scanner/scanFiles";
import { parseFile } from "../parser/parseFile";

import { componentAnalyzer } from "../analyzers/componentAnalyzer";
import { hooksAnalyzer } from "../analyzers/hooksAnalyzer";
import { reduxAnalyzer } from "../analyzers/reduxAnalyzer";
import { contextAnalyzer } from "../analyzers/contextAnalyzer";
import { typescriptAnalyzer } from "../analyzers/typescriptAnalyzer";

import { consoleReporter } from "../reporters/consoleReporter";
import { jsonReporter } from "../reporters/jsonReporter";

async function main() {
  const projectPath = process.argv[2];

  if (!projectPath) {
    console.log("Please provide project path");
    return;
  }

  const files = await scanFiles(projectPath);

  let totalComponents = 0;
  let totalHooks = 0;
  let totalUseState = 0;
  let totalUseEffect = 0;

  let reduxDetected = false;
  let contextDetected = false;
  let tsDetected = false;

  for (const file of files) {
    const ast = parseFile(file);

    totalComponents += componentAnalyzer(ast);

    const hooksData = hooksAnalyzer(ast);

    totalHooks += hooksData.hooks;
    totalUseState += hooksData.useStateCount;
    totalUseEffect += hooksData.useEffectCount;

    if (reduxAnalyzer(ast)) {
      reduxDetected = true;
    }

    if (contextAnalyzer(ast)) {
      contextDetected = true;
    }

    if (typescriptAnalyzer(file)) {
      tsDetected = true;
    }
  }

  const report = {
    totalFiles: files.length,
    reactComponents: totalComponents,
    hooks: totalHooks,
    useStateCount: totalUseState,
    useEffectCount: totalUseEffect,
    reduxDetected,
    contextApiDetected: contextDetected,
    typescriptDetected: tsDetected
  };
``
  consoleReporter(report);
  jsonReporter(report);
}

main();
