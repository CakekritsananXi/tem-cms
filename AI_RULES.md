# AI Development Rules for ContentFlow

This document outlines the rules and conventions for AI-driven development of the ContentFlow application. Following these guidelines ensures consistency, maintainability, and adherence to the project's architectural principles.

## Tech Stack Overview

The application is built with a modern, lightweight tech stack:

*   **Framework:** React 18 with TypeScript for building the user interface.
*   **Build Tool:** Vite for fast development and optimized builds.
*   **Routing:** React Router for client-side navigation and URL management.
*   **Styling:** Tailwind CSS for a utility-first styling approach. All components are styled directly with Tailwind classes.
*   **Icons:** Lucide React for a comprehensive and consistent set of icons.
*   **Drag and Drop:** React DnD for implementing drag-and-drop functionality, particularly in the calendar view.
*   **Date Handling:** `date-fns` for reliable and straightforward date manipulation.
*   **Code Quality:** ESLint is configured to enforce code style and catch potential errors.

## Library Usage and Coding Conventions

### 1. UI Components

*   **New Components:** For any new UI elements (buttons, modals, inputs, etc.), prioritize using components from the `shadcn/ui` library. These are pre-installed and should be imported as needed.
*   **Custom Components:** If a `shadcn/ui` component doesn't fit the requirement, create a new custom component in the `src/components/` directory.
*   **Styling:** All custom components MUST be styled using Tailwind CSS utility classes. Avoid writing custom CSS files or using inline `style` attributes.

### 2. Icons

*   **Exclusively use `lucide-react`** for all icons to maintain visual consistency. Do not install or use any other icon libraries.

### 3. Routing

*   All application routes are managed by `react-router-dom`.
*   Define all top-level routes within `src/App.tsx`.
*   Use the `useNavigate` hook for programmatic navigation and `NavLink` or `Link` for declarative navigation.

### 4. State Management

*   Keep state management simple. Use React's built-in hooks (`useState`, `useReducer`, `useContext`) for managing component and application state.
*   Avoid introducing complex state management libraries like Redux or Zustand unless absolutely necessary and explicitly requested.

### 5. Drag and Drop

*   For any features requiring drag-and-drop functionality, use the installed `react-dnd` and `react-dnd-html5-backend` libraries.

### 6. Dates and Times

*   Use the `date-fns` library for all date and time parsing, formatting, and manipulation. Do not use Moment.js or other date libraries.

### 7. File Structure

*   **Pages:** Place top-level page components in `src/pages/`. Each page should correspond to a route.
*   **Components:** Place reusable components in `src/components/`. Create subdirectories within `src/components/` to group related components (e.g., `src/components/dashboard/`).
*   **One Component Per File:** Every React component must reside in its own `.tsx` file. The filename should match the component name (e.g., `QuickActions.tsx`).