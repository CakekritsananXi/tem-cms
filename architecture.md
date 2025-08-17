# Application Architecture

This document outlines the architecture of the ContentFlow application. The diagram below is created using Mermaid syntax and can be rendered in any compatible viewer (like the GitHub markdown preview or a dedicated editor).

## Frontend Architecture Diagram

```mermaid
graph TD
    subgraph "Browser"
        App[App.tsx]
    end

    subgraph "Routing (react-router-dom)"
        R_Dashboard["/"]
        R_Calendar["/calendar"]
        R_Ideation["/ideation"]
        R_Strategy["/strategy"]
        R_Library["/library"]
        R_Analytics["/analytics"]
        R_Collaboration["/collaboration"]
    end

    subgraph "Pages"
        P_Dashboard[Dashboard.tsx]
        P_Calendar[Calendar.tsx]
        P_Ideation[Ideation.tsx]
        P_Strategy[Strategy.tsx]
        P_Library[Library.tsx]
        P_Analytics[Analytics.tsx]
        P_Collaboration[Collaboration.tsx]
    end

    subgraph "Shared Components"
        C_Navigation[Navigation.tsx]
    end

    subgraph "Feature Components"
        C_Dashboard[...]
        C_Calendar[...]
        C_Ideation[...]
        C_Strategy[...]
        C_Library[...]
        C_Analytics[...]
        C_Collaboration[...]
    end

    %% Core Application Flow
    App --> C_Navigation
    App --> R_Dashboard
    App --> R_Calendar
    App --> R_Ideation
    App --> R_Strategy
    App --> R_Library
    App --> R_Analytics
    App --> R_Collaboration

    %% Route to Page Mapping
    R_Dashboard --> P_Dashboard
    R_Calendar --> P_Calendar
    R_Ideation --> P_Ideation
    R_Strategy --> P_Strategy
    R_Library --> P_Library
    R_Analytics --> P_Analytics
    R_Collaboration --> P_Collaboration

    %% Page to Component Mapping
    P_Dashboard --> C_Dashboard
    P_Calendar --> C_Calendar
    P_Ideation --> C_Ideation
    P_Strategy --> C_Strategy
    P_Library --> C_Library
    P_Analytics --> C_Analytics
    P_Collaboration --> C_Collaboration

    %% Styling
    style App fill:#f3f4f6,stroke:#4b5563,stroke-width:2px
    style C_Navigation fill:#e5e7eb,stroke:#4b5563,stroke-width:2px
    subgraph "Styling"
        Tailwind[Tailwind CSS]
    end
    P_Dashboard --> Tailwind
    P_Calendar --> Tailwind
    C_Navigation --> Tailwind
```

### Architectural Overview

-   **Entry Point**: `src/main.tsx` renders the main `App` component.
-   **Core Component (`App.tsx`)**: This component sets up the `DndProvider` for drag-and-drop functionality and initializes `react-router-dom` for client-side routing. It also renders the persistent `Navigation` component.
-   **Routing**: All top-level routes are defined in `App.tsx`. Each route maps to a specific page component located in `src/pages/`.
-   **Pages (`src/pages/`)**: These are top-level components that compose the main view for each route. They are responsible for fetching page-specific data (if any) and assembling feature-specific components.
-   **Components (`src/components/`)**: Reusable UI elements are organized into subdirectories based on the feature they belong to (e.g., `dashboard`, `calendar`). This promotes modularity and separation of concerns.
-   **State Management**: The application currently relies on local component state (`useState`) for managing UI logic. There is no global state management library.
-   **Styling**: Styling is handled exclusively by **Tailwind CSS**, following a utility-first approach. There are no separate CSS files.
-   **Backend/API**: This is a purely frontend application. There are no backend APIs, databases, or authentication flows defined in the current codebase. All data is hardcoded within the components.