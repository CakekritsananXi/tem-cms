# ContentFlow - Content Planning & Strategy Platform

ContentFlow is a modern, web-based application designed to streamline the content creation lifecycle. It provides a centralized hub for ideation, strategic planning, scheduling, and collaboration, enabling content teams to work more efficiently and effectively.

## Table of Contents

1.  [Tech Stack](#tech-stack)
2.  [Prerequisites](#prerequisites)
3.  [Installation](#installation)
4.  [Running the Application](#running-the-application)
5.  [Available Scripts](#available-scripts)
6.  [Environment Variables](#environment-variables)
7.  [Development Guidelines](#development-guidelines)
    *   [Code Style](#code-style)
    *   [Git Workflow](#git-workflow)
    *   [Pull Requests](#pull-requests)
8.  [Deployment](#deployment)

## Tech Stack

-   **Framework:** [React 18](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
-   **Build Tool:** [Vite](https://vitejs.dev/)
-   **Routing:** [React Router](https://reactrouter.com/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)
-   **Drag & Drop:** [React DnD](https://react-dnd.github.io/react-dnd/about)
-   **Date Handling:** [date-fns](https://date-fns.org/)

## Prerequisites

-   [Node.js](https://nodejs.org/) (v18.x or later recommended)
-   [npm](https://www.npmjs.com/) (v9.x or later recommended) or [yarn](https://yarnpkg.com/)

## Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/contentflow.git
    cd contentflow
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the project root by copying the example file:
    ```bash
    cp .env.example .env
    ```
    Update the variables in `.env` as needed for your local environment.

## Running the Application

To start the development server, run:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` by default.

## Available Scripts

-   `npm run dev`: Starts the development server with Hot Module Replacement (HMR).
-   `npm run build`: Compiles and bundles the application for production.
-   `npm run lint`: Lints the codebase using ESLint to find and fix problems.
-   `npm run preview`: Starts a local server to preview the production build.

For more details, see the [Scripts Documentation](./scripts.md).

## Environment Variables

All required environment variables are documented in the `.env.example` file. These are necessary for the application to connect to backend services and external APIs.

## Development Guidelines

### Code Style

This project uses ESLint for code linting and Prettier for formatting. It's recommended to use an editor extension to automatically format code on save.

### Git Workflow

1.  **Branch Naming:** All branches should follow the format `[type]/[ticket-number]-[short-description]`.
    -   `feat/T-123-add-user-authentication`
    -   `fix/T-456-resolve-calendar-bug`
    -   `chore/T-789-update-dependencies`

2.  **Commits:** Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Pull Requests

-   Create a Pull Request (PR) from your feature branch to the `main` branch.
-   Use the provided [PR template](./.github/PULL_REQUEST_TEMPLATE.md) to describe your changes.
-   Ensure all CI checks pass.
-   At least one code review approval is required before merging.

## Deployment

Deployment is handled via automated CI/CD pipelines triggered by merges to the `main` branch. Ensure all environment variables are configured correctly in the deployment environment (e.g., Vercel, Netlify, AWS).

**Rollback Procedure:**
In case of a critical issue, revert the merge commit from the `main` branch and redeploy the previous stable version.