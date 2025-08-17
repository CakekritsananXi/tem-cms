import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Navigation from './components/Navigation';
import Dashboard from './features/dashboard/DashboardPage.tsx';
import Calendar from './features/calendar/CalendarPage.tsx';
import Ideation from './features/ideation/IdeationPage.tsx';
import Strategy from './features/strategy/StrategyPage.tsx';
import Library from './features/library/LibraryPage.tsx';
import Analytics from './features/analytics/AnalyticsPage.tsx';
import Collaboration from './features/collaboration/CollaborationPage.tsx';

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <Router>
        <div className="min-h-screen bg-cream">
          <Navigation />
          <main className="transition-all duration-300 ease-in-out">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/ideation" element={<Ideation />} />
              <Route path="/strategy" element={<Strategy />} />
              <Route path="/library" element={<Library />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/collaboration" element={<Collaboration />} />
            </Routes>
          </main>
        </div>
      </Router>
    </DndProvider>
  );
}

export default App;