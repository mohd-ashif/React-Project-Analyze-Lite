import traverse from "@babel/traverse";

export function reactTraverser(ast: any, visitor: any) {
  traverse(ast, visitor);
}
