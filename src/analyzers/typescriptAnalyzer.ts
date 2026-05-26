export function typescriptAnalyzer(filePath: string): boolean {
  return filePath.endsWith(".ts") || filePath.endsWith(".tsx");
}
