import traverse from "@babel/traverse";
import { isReactComponent } from "../utils/isReactComponent";

export function componentAnalyzer(ast: any): number {
  let count = 0;

  traverse(ast, {
    FunctionDeclaration(path) {
      const name = path.node.id?.name;

      if (name && isReactComponent(name)) {
        count++;
      }
    },
    
    VariableDeclarator(path) {
      const name = path.node.id.type === "Identifier"
        ? path.node.id.name
        : "";

      if (name && isReactComponent(name)) {
        count++;
      }
    }
  });

  return count;
}
