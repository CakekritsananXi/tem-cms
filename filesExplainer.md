# File Structure Analysis

This document provides a complete breakdown of the ContentFlow application's file structure. Each file includes a complexity indicator based on its number of imports:
- 🟢 **Low Complexity** (0-3 imports)
- 🟡 **Medium Complexity** (4-7 imports)
- 🔴 **High Complexity** (8+ imports)

---

```
.
├── src/
│   ├── App.tsx 🔴 - The main application component that sets up routing.
│   ├── main.tsx 🟡 - The entry point of the application, renders the root component.
│   ├── vite-env.d.ts 🟢 - TypeScript definitions for Vite environment variables.
│   │
│   ├── components/
│   │   ├── Navigation.tsx 🔴 - The main navigation bar for the application.
│   │   │
│   │   ├── analytics/
│   │   │   ├── ChannelAnalytics.tsx 🟢 - Component to display channel performance metrics.
│   │   │   ├── ContentPerformance.tsx 🟢 - Component showing top-performing content pieces.
│   │   │   ├── MetricsOverview.tsx 🟢 - High-level overview of key analytics metrics.
│   │   │   └── PlanningInsights.tsx 🟢 - Component offering actionable insights for content planning.
│   │   │
│   │   ├── calendar/
│   │   │   ├── CalendarGrid.tsx 🟡 - The main grid view for the monthly/weekly/daily calendar.
│   │   │   └── ContentCard.tsx 🟢 - A draggable card representing a piece of content.
│   │   │
│   │   ├── collaboration/
│   │   │   ├── ActivityFeed.tsx 🟢 - Displays a feed of recent team activities.
│   │   │   ├── RecentCollaboration.tsx 🟢 - Shows recent comments, edits, and reviews.
│   │   │   ├── SharedProjects.tsx 🟢 - Lists projects shared among team members.
│   │   │   └── TeamMembers.tsx 🟢 - Component to display and manage team members.
│   │   │
│   │   ├── dashboard/
│   │   │   ├── ContentPillars.tsx 🟢 - Visualizes progress on different content pillars.
│   │   │   ├── QuickActions.tsx 🟢 - Provides shortcuts to common application actions.
│   │   │   ├── RecentActivity.tsx 🟢 - A feed of the user's most recent activities.
│   │   │   └── UpcomingDeadlines.tsx 🟢 - Lists upcoming content deadlines.
│   │   │
│   │   ├── ideation/
│   │   │   ├── IdeaBoard.tsx 🟢 - A board to display and manage content ideas.
│   │   │   ├── IdeaCapture.tsx 🟢 - A modal form for capturing new content ideas.
│   │   │   └── TopicClusters.tsx 🟢 - Groups related ideas into topic clusters.
│   │   │
│   │   ├── library/
│   │   │   ├── AssetGrid.tsx 🟢 - Displays library assets in a grid layout.
│   │   │   ├── AssetList.tsx 🟢 - Displays library assets in a list/table layout.
│   │   │   └── FolderTree.tsx 🟢 - A tree view for navigating library folders.
│   │   │
│   │   └── strategy/
│   │       ├── ContentBriefs.tsx 🟢 - Component for managing content briefs.
│   │       ├── ContentPillarsStrategy.tsx 🟢 - Defines the high-level content pillar strategy.
│   │       └── StrategicGoals.tsx 🟢 - Tracks progress against strategic content goals.
│   │
│   └── pages/
│       ├── Analytics.tsx 🟡 - Page for viewing content performance analytics.
│       ├── Calendar.tsx 🟡 - The main editorial calendar page.
│       ├── Collaboration.tsx 🟡 - Page for team collaboration features.
│       ├── Dashboard.tsx 🟡 - The main dashboard and landing page after login.
│       ├── Ideation.tsx 🟡 - Page for brainstorming and managing content ideas.
│       ├── Library.tsx 🟡 - The content asset library page.
│       └── Strategy.tsx 🟡 - Page for defining and tracking content strategy.
│
└── AI_RULES.md - Guidelines for AI-driven development of this application.
```

### Statistics
- **Total Files Analyzed**: 35
- **Complexity Distribution**:
  - 🔴 High: 2 files (6%)
  - 🟡 Medium: 8 files (23%)
  - 🟢 Low: 25 files (71%)