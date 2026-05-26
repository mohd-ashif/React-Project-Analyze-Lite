import fs from "fs";

export function jsonReporter(data: any) {
  fs.writeFileSync(
    "analysis-report.json",
    JSON.stringify(data, null, 2)
  );
}
