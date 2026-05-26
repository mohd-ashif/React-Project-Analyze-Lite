import traverse from "@babel/traverse";

export function reduxAnalyzer(ast: any): boolean {
  let detected = false;

  traverse(ast, {
    ImportDeclaration(path) {
      const source = path.node.source.value;

      if (
        source.includes("redux") ||
        source.includes("react-redux")
      ) {
        detected = true;
      }
    }
  });

  return detected;
}
