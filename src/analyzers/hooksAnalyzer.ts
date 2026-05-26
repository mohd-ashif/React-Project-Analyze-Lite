import traverse from "@babel/traverse";

export function hooksAnalyzer(ast: any) {
  let hooks = 0;
  let useStateCount = 0;
  let useEffectCount = 0;

  traverse(ast, {
    Identifier(path) {
      const name = path.node.name;

      if (name.startsWith("use")) {
        hooks++;
      }

      if (name === "useState") {
        useStateCount++;
      }

      if (name === "useEffect") {
        useEffectCount++;
      }
    }
  });

  return {
    hooks,
    useStateCount,
    useEffectCount
  };
}
