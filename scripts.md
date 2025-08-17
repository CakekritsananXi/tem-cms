# NPM Scripts

This document provides details on the npm scripts available in `package.json`.

| Script      | Description                                                               | Parameters | Example Command   | Troubleshooting                                                              |
|-------------|---------------------------------------------------------------------------|------------|-------------------|------------------------------------------------------------------------------|
| `dev`       | Starts the Vite development server with Hot Module Replacement (HMR).     | None       | `npm run dev`     | If the port is in use, Vite will automatically try the next available port.  |
| `build`     | Compiles and bundles the application for production into the `dist/` dir. | None       | `npm run build`   | Build failures are often due to TypeScript errors or missing dependencies.   |
| `lint`      | Runs ESLint to analyze the code for potential errors and style issues.    | None       | `npm run lint`    | Run `eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0` to see detailed output. |
| `preview`   | Starts a local static web server to preview the production build.         | None       | `npm run preview` | This command should only be run after a successful `npm run build`.          |