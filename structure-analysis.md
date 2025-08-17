# Structure Analysis & Recommendations

This document analyzes the current project structure and provides recommendations for a more scalable, feature-based organization.

### Current Organization: Domain-Based

The project currently uses a **domain-based** (or type-based) structure. Code is grouped by its type or function within the application.

```
/src
├── components/
│   ├── dashboard/
│   ├── calendar/
│   └── ...
├── pages/
│   ├── Dashboard.tsx
│   ├── Calendar.tsx
│   └── ...
└── lib/
```

**Pros:**
-   Simple and easy to understand for small projects.
-   Clear separation between "pages" and "reusable components".

**Cons:**
-   As the application grows, related files (e.g., a page, its components, hooks, and types) become scattered across different directories.
-   Can be difficult to navigate when working on a specific feature.
-   Increases the cognitive load to locate all parts of a feature.

### Recommended Organization: Feature-Based (Slices)

A **feature-based** structure co-locates all files related to a single feature in the same directory. This is often considered a best practice for scalable React applications.

**Proposed Structure:**

```
/src
├── components/       # Truly global, reusable components (Button, Input, etc.)
├── features/         # New directory for feature slices
│   ├── dashboard/
│   │   ├── index.ts
│   │   ├── DashboardPage.tsx
│   │   ├── components/
│   │   │   ├── QuickActions.tsx
│   │   │   └── RecentActivity.tsx
│   │   └── hooks/
│   │       └── useDashboardMetrics.ts
│   ├── calendar/
│   │   ├── index.ts
│   │   ├── CalendarPage.tsx
│   │   ├── components/
│   │   │   ├── CalendarGrid.tsx
│   │   │   └── ContentCard.tsx
│   │   └── types/
│   │       └── index.ts
│   └── ...
├── lib/              # Core utilities (date formatting, etc.)
└── App.tsx           # App layout and routing
```

**Pros:**
-   **Scalability:** Easier to add or remove features without affecting the rest of the codebase.
-   **Co-location:** All logic for a feature (UI, state, types, hooks) lives in one place, making it easier to find and modify.
-   **Reduced Cognitive Load:** Developers can focus on a single directory when working on a feature.
-   **Clearer Boundaries:** Promotes stronger encapsulation and reduces unintended dependencies between features.

### Migration Guide

1.  **Create `src/features` directory:** This will be the new home for all feature-specific code.
2.  **Migrate one feature at a time:** Start with a small feature, like "Dashboard".
    -   Create a `src/features/dashboard` directory.
    -   Move `src/pages/Dashboard.tsx` to `src/features/dashboard/DashboardPage.tsx`.
    -   Move the contents of `src/components/dashboard` to `src/features/dashboard/components/`.
    -   Update all import paths in the moved files.
    -   Update the route in `App.tsx` to point to the new `DashboardPage.tsx`.
3.  **Identify shared components:** As you migrate, move any truly generic components (like a `Button` or `Modal`) to the root `src/components` directory.
4.  **Repeat:** Continue this process for all other features (`calendar`, `ideation`, etc.).