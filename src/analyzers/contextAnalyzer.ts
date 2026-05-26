import traverse from "@babel/traverse";

export function contextAnalyzer(ast: any): boolean {
  let detected = false;

  traverse(ast, {
    Identifier(path) {
      if (path.node.name === "createContext") {
        detected = true;
      }
    }
  });

  return detected;
}
