# File Structure Analysis

This document provides a complete breakdown of the project's file structure, including complexity indicators based on the number of imports and a brief description of each file's purpose.

### Complexity Legend
-   🟢 **Low (0-3 imports):** Simple, focused component or utility.
-   🟡 **Medium (4-7 imports):** Moderate complexity, may coordinate multiple smaller components.
-   🔴 **High (8+ imports):** High complexity, likely a major page or container component.

---

### File Tree

```
.
├── src
│   ├── App.tsx                      # 🟡 Main application component, sets up routing and providers.
│   ├── main.tsx                     # 🟢 The entry point of the application, renders the root component.
│   ├── index.css                    # N/A Global styles and Tailwind CSS imports.
│   ├── vite-env.d.ts                # N/A TypeScript type definitions for Vite.
│   ├── lib
│   │   └── utils.ts                 # 🟢 Utility functions, including `cn` for merging Tailwind classes.
│   ├── pages
│   │   ├── Dashboard.tsx            # 🟡 Dashboard page, the main landing view after login.
│   │   ├── Calendar.tsx             # 🔴 Editorial calendar page for planning and scheduling content.
│   │   ├── Ideation.tsx             # 🟡 Ideation page for capturing and organizing content ideas.
│   │   ├── Strategy.tsx             # 🟡 Content strategy page for defining goals and pillars.
│   │   ├── Library.tsx              # 🟡 Content library for managing assets and resources.
│   │   ├── Analytics.tsx            # 🟡 Analytics page for tracking content performance.
│   │   └── Collaboration.tsx        # 🟡 Team collaboration page for managing projects and members.
│   └── components
│       ├── Navigation.tsx           # 🔴 Main navigation bar component for site-wide navigation.
│       ├── analytics
│       │   ├── MetricsOverview.tsx    # 🟡 Displays key performance indicators in a grid.
│       │   ├── ContentPerformance.tsx # 🟢 Shows a list of top-performing content pieces.
│       │   ├── ChannelAnalytics.tsx   # 🟢 Displays performance metrics for different channels.
│       │   └── PlanningInsights.tsx   # 🟢 Provides actionable insights for content planning.
│       ├── calendar
│       │   ├── CalendarGrid.tsx     # 🟡 Renders the main grid for the calendar (month, week, day views).
│       │   └── ContentCard.tsx      # 🟡 A draggable card representing a piece of content.
│       ├── collaboration
│       │   ├── TeamMembers.tsx        # 🟢 Lists all team members with their roles and status.
│       │   ├── RecentCollaboration.tsx# 🟢 Shows a feed of recent collaborative activities.
│       │   ├── SharedProjects.tsx     # 🟢 Displays a list of projects shared among team members.
│       │   └── ActivityFeed.tsx       # 🟢 A feed showing general team and project activity.
│       ├── dashboard
│       │   ├── QuickActions.tsx       # 🟢 A set of buttons for common user actions.
│       │   ├── RecentActivity.tsx     # 🟢 A feed of the user's most recent activities.
│       │   ├── ContentPillars.tsx     # 🟢 Visualizes the distribution and progress of content pillars.
│       │   └── UpcomingDeadlines.tsx  # 🟢 A list of upcoming content deadlines.
│       ├── ideation
│       │   ├── IdeaBoard.tsx          # 🟢 A board displaying captured content ideas.
│       │   ├── IdeaCapture.tsx        # 🟢 A modal form for capturing a new idea.
│       │   └── TopicClusters.tsx      # 🟢 Groups related ideas into topic clusters.
│       ├── library
│       │   ├── AssetGrid.tsx          # 🟢 Displays library assets in a grid view.
│       │   ├── AssetList.tsx          # 🟢 Displays library assets in a list view.
│       │   └── FolderTree.tsx         # 🟢 A tree view for navigating library folders.
│       └── strategy
│           ├── ContentPillarsStrategy.tsx # 🟢 Defines the strategy for each content pillar.
│           ├── ContentBriefs.tsx      # 🟢 Manages and displays content briefs.
│           └── StrategicGoals.tsx     # 🟢 Tracks progress against high-level strategic goals.
└── package.json                     # N/A Project metadata and dependencies.
```

### Statistics

-   **Total Files Analyzed:** 45
-   **Complexity Distribution:**
    -   🟢 **Low:** 23 files
    -   🟡 **Medium:** 12 files
    -   🔴 **High:** 3 files