# React Project Analyzer CLI

A powerful CLI tool that analyzes React projects using AST parsing to extract valuable insights about your codebase.

## Features

- ✅ Detect React components
- ✅ Detect React hooks (useState, useEffect, etc.)
- ✅ Detect TypeScript usage
- ✅ Detect Redux integration
- ✅ Detect Context API usage
- ✅ Count files, components, and hooks
- ✅ Generate project reports (console & JSON)

## Installation

```bash
npm install
```

## Usage

### Analyze a React Project

```bash
npm run analyze ./path-to-your-project
```

### Run Main Entry Point

```bash
npm start
```

## Project Structure

```
src/
├── cli/              # CLI entry point
├── scanner/          # File scanning with ignore rules
├── parser/           # AST parsing using Babel
├── analyzers/        # Component, hooks, Redux, Context, TypeScript analyzers
├── traversers/       # AST traversal utilities
├── reporters/        # Console and JSON reporting
├── types/            # TypeScript type definitions
├── utils/            # Utilities (React detection, logging)
└── index.ts          # Main entry point
```

## Example Output

```
===== React Project Analysis =====

Total Files: 1
React Components: 1
Hooks: 2
useState Count: 1
useEffect Count: 1
Redux Detected: false
Context API Detected: true
TypeScript Detected: false
```

## Sample Project

A sample React project is included in `sample-project/App.jsx` for testing purposes.

```bash
npm run analyze ./sample-project
```

## Next Level Features

Future enhancements:
- Large component detection
- Detect prop drilling
- Detect Redux Toolkit
- Detect Zustand
- Detect React Router
- Detect API calls
- Detect unused components
- Complexity scoring

## Tech Stack

- **Parser**: @babel/parser
- **Traversal**: @babel/traverse
- **CLI Output**: chalk
- **File Globbing**: glob
- **Language**: TypeScript with ts-node

## License

MIT
