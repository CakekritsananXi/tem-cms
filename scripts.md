# NPM Scripts Reference

This document provides details on the scripts available in `package.json` for developing, building, and maintaining the application.

| Script | Description | Parameters | Example | Troubleshooting |
|--------|-------------|------------|---------|-----------------|
| `dev` | Starts the Vite development server with Hot Module Replacement (HMR). This is the primary command for local development. | `--port <number>` (Optional) to specify a port. | `npm run dev` <br> `npm run dev -- --port 3000` | Fails if the default port (5173) is in use. Use the `--port` flag to specify an alternative. |
| `build` | Compiles and bundles the application for production. It outputs optimized, static assets to the `dist/` directory. | None | `npm run build` | Build may fail due to TypeScript errors or ESLint violations. Check the console output for specific error messages. |
| `lint` | Runs ESLint on all `.ts` and `.tsx` files to check for code quality and style issues. | `--fix` (Optional) to automatically fix fixable issues. | `npm run lint` <br> `npm run lint -- --fix` | Reports errors for code that violates the configured ESLint rules. Run with `--fix` to resolve simple issues automatically. |
| `preview` | Starts a local server to preview the production build from the `dist/` directory. Useful for verifying the build before deployment. | None | `npm run build && npm run preview` | This command will fail if you haven't run `npm run build` first, as it requires the `dist/` directory to exist. |