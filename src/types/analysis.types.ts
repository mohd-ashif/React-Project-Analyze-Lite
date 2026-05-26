export interface ProjectAnalysis {
  totalFiles: number;
  reactComponents: number;
  hooks: number;
  useStateCount: number;
  useEffectCount: number;
  reduxDetected: boolean;
  contextApiDetected: boolean;
  typescriptDetected: boolean;
}
