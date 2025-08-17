# Application Architecture

This document outlines the high-level architecture of the ContentFlow application. The diagram below illustrates the primary components, routing, and data flow patterns.

### Architecture Diagram (Mermaid Syntax)

```mermaid
graph TD
    subgraph "Browser"
        A[index.html] --> B{main.tsx};
    end

    subgraph "React Application"
        B --> C[DndProvider];
        C --> D[Router];
        D --> E[App.tsx];
        E --> F[Navigation];
        E --> G{Routes};

        subgraph "Pages"
            G --> P1[Dashboard];
            G --> P2[Calendar];
            G --> P3[Ideation];
            G --> P4[Strategy];
            G --> P5[Library];
            G --> P6[Analytics];
            G --> P7[Collaboration];
        end

        subgraph "Components"
            P1 --> C_DB1[QuickActions];
            P1 --> C_DB2[RecentActivity];
            P1 --> C_DB3[ContentPillars];
            P1 --> C_DB4[UpcomingDeadlines];

            P2 --> C_CAL1[CalendarGrid];
            P2 --> C_CAL2[ContentCard];

            P6 --> C_ANA1[MetricsOverview];
            P6 --> C_ANA2[ContentPerformance];
        end
    end

    subgraph "Styling & Utilities"
        S1[Tailwind CSS];
        S2[date-fns];
        S3[lucide-react];
    end

    style F fill:#f3e8d7,stroke:#333,stroke-width:2px
    style P1 fill:#e3f2fd,stroke:#333,stroke-width:1px
    style P2 fill:#e3f2fd,stroke:#333,stroke-width:1px
    style P3 fill:#e3f2fd,stroke:#333,stroke-width:1px
    style P4 fill:#e3f2fd,stroke:#333,stroke-width:1px
    style P5 fill:#e3f2fd,stroke:#333,stroke-width:1px
    style P6 fill:#e3f2fd,stroke:#333,stroke-width:1px
    style P7 fill:#e3f2fd,stroke:#333,stroke-width:1px
```

### Key Architectural Concepts

1.  **Component-Based Structure:**
    The application is built with React, following a component-based architecture. The UI is divided into two main categories:
    -   **Pages (`src/pages`):** Top-level components that correspond to a specific route (e.g., `/dashboard`, `/calendar`).
    -   **Components (`src/components`):** Reusable UI elements that are composed to build pages. These are further organized by feature (e.g., `dashboard`, `calendar`).

2.  **Routing:**
    Client-side routing is managed by `react-router-dom`. All routes are defined in `App.tsx`, which maps URL paths to their corresponding page components. The `Navigation` component uses `NavLink` to provide a consistent navigation experience.

3.  **State Management:**
    State is managed locally within components using React's built-in hooks (`useState`). There is no global state management library like Redux or Zustand, keeping the architecture simple and lightweight. Data is passed down from parent to child components via props.

4.  **Drag and Drop:**
    `react-dnd` with the `HTML5Backend` is used to implement drag-and-drop functionality, primarily within the Calendar page to allow users to move `ContentCard` components across the `CalendarGrid`.

5.  **Styling:**
    Styling is handled exclusively with Tailwind CSS. This utility-first approach allows for rapid development and consistent design without writing custom CSS. The `cn` utility function in `src/lib/utils.ts` is used to conditionally merge Tailwind classes.

6.  **External Integrations:**
    The current codebase is frontend-only and does not feature any explicit backend or third-party API integrations. All data is hardcoded within the components for demonstration purposes.