# ContentFlow - Content Strategy & Planning Application

ContentFlow is a modern, web-based application designed to help content creators, marketers, and teams plan, strategize, and manage their content lifecycle. From ideation to analytics, ContentFlow provides a centralized hub for a streamlined content workflow.

## Table of Contents

1.  [Technical Requirements](#technical-requirements)
2.  [Installation Guide](#installation-guide)
3.  [Development Guidelines](#development-guidelines)
4.  [Deployment Process](#deployment-process)

---

## Technical Requirements

### Development Environment
- **Node.js**: `v18.x` or later
- **npm**: `v9.x` or later (or `yarn v1.22.x` or later)
- **Operating System**: macOS, Windows (with WSL2), or Linux
- **Browser**: A modern web browser with developer tools (Chrome, Firefox, Edge).

### System Dependencies
This project has no external system dependencies beyond the Node.js runtime and a package manager.

### Environment Variables
This project does not currently require any environment variables. An example file (`.env.example`) is provided for future use. If variables are added, they should be documented there and loaded by the Vite development server.

---

## Installation Guide

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/contentflow.git
    cd contentflow
    ```

2.  **Install dependencies:**
    Using npm:
    ```bash
    npm install
    ```
    Using yarn:
    ```bash
    yarn install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`. The server supports Hot Module Replacement (HMR) for a fast development experience.

### Troubleshooting
- **Dependency Issues:** If you encounter issues after `npm install`, try deleting `node_modules` and `package-lock.json`, then run `npm install` again.
- **Port Conflict:** If port 5173 is in use, the server may fail to start. You can specify a different port: `npm run dev -- --port 3000`.

---

## Development Guidelines

### Code Style
- The project uses **ESLint** to enforce code quality and style.
- **TypeScript** is used for static typing. Please adhere to strong typing practices.
- **Tailwind CSS** is used for styling. Follow utility-first principles and avoid writing custom CSS files.
- Component structure should follow the "one component per file" rule.

### Git Workflow
- **Branch Naming:** All branches should follow the format `[type]/[ticket-number]-[description]`.
  - `[type]`: `feat`, `fix`, `chore`, `docs`, `refactor`
  - `[ticket-number]`: e.g., `PROJ-123`
  - `[description]`: A short, kebab-case description.
  - **Example:** `feat/CF-42-add-user-authentication`

- **Commits:** Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Pull Request (PR) Process
- All new code must be submitted via a Pull Request from a feature branch to `main`.
- Use the provided Pull Request template in GitHub.
- Ensure your PR includes a clear description of changes, testing steps, and any relevant screenshots.
- At least one approval from a team member is required to merge.

---

## Deployment Process

This is a static React application built with Vite.

1.  **Build the application:**
    ```bash
    npm run build
    ```
    This command bundles the application into the `dist/` directory.

2.  **Deploy:**
    The `dist/` directory contains the production-ready static assets. Deploy this directory to any static hosting provider, such as:
    - Vercel
    - Netlify
    - AWS S3 with CloudFront
    - GitHub Pages

### Rollback Procedures
For most static hosting providers, rollbacks can be performed by redeploying a previous Git commit or selecting a previous deployment from the provider's dashboard.