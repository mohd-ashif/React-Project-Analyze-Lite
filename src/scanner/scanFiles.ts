import { glob } from "glob";

export async function scanFiles(projectPath: string): Promise<string[]> {
  const files = await glob(`${projectPath}/**/*.{js,jsx,ts,tsx}`, {
    ignore: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**"
    ]
  });

  return files;
}
