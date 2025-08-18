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
import SessionContextProvider from './components/SessionContextProvider.tsx';
import Login from './pages/Login.tsx';
import ToastProvider from './components/ToastProvider.tsx';
import SettingsPage from './pages/SettingsPage.tsx';
import SocialAccountsPage from './features/social/SocialAccountsPage.tsx';

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <Router>
        <SessionContextProvider>
          <div className="min-h-screen bg-cream">
            <ToastProvider />
            {/* Navigation should only show if authenticated, or be a different component for unauthenticated */}
            {/* For now, it will always show, but the SessionContextProvider will redirect if not logged in */}
            <Navigation /> 
            <main className="transition-all duration-300 ease-in-out">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Dashboard />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/ideation" element={<Ideation />} />
                <Route path="/strategy" element={<Strategy />} />
                <Route path="/library" element={<Library />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/collaboration" element={<Collaboration />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/social-accounts" element={<SocialAccountsPage />} />
              </Routes>
            </main>
          </div>
        </SessionContextProvider>
      </Router>
    </DndProvider>
  );
}

export default App;