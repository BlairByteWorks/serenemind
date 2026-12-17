import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Session from './pages/Session';
import Journal from './pages/Journal';
import Approach from './pages/Approach';
import Privacy from './pages/Privacy';
import Auth from './pages/Auth';
import NotFound from './pages/NotFound';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { useTheme } from './hooks/useTheme';
import { useAuth } from './hooks/useAuth';
import { useSessionStore } from './hooks/useSessionStore';

function App() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { user, signUp, signIn, signOut, deleteAccount } = useAuth();
  const {
    sessions,
    saveSessionRecord,
    deleteSessionRecord,
    wipeAllSessions,
    exportSessionsJson,
    exportSessionsMarkdown,
    exportSingleSessionMarkdown,
  } = useSessionStore({ user });

  const isWorkspace = location.pathname === '/chat';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar theme={theme} onToggleTheme={toggleTheme} user={user} onSignOut={signOut} />
      <ErrorBoundary>
        <div className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/chat"
              element={<Session onPersistSession={saveSessionRecord} />}
            />
            <Route
              path="/journal"
              element={
                <Journal
                  user={user}
                  sessions={sessions}
                  onDeleteSession={deleteSessionRecord}
                  onWipeAll={wipeAllSessions}
                  onExportJson={exportSessionsJson}
                  onExportMarkdown={exportSessionsMarkdown}
                  onExportSingleMarkdown={exportSingleSessionMarkdown}
                />
              }
            />
            <Route path="/approach" element={<Approach />} />
            <Route path="/about" element={<Approach />} />
            <Route
              path="/privacy"
              element={
                <Privacy
                  user={user}
                  onWipeAll={wipeAllSessions}
                  onDeleteAccount={deleteAccount}
                  sessionCount={sessions.length}
                />
              }
            />
            <Route
              path="/signup"
              element={<Auth mode="signup" user={user} onSignUp={signUp} onSignIn={signIn} />}
            />
            <Route
              path="/signin"
              element={<Auth mode="signin" user={user} onSignUp={signUp} onSignIn={signIn} />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </ErrorBoundary>
      {!isWorkspace && <Footer />}
    </div>
  );
}

export default App;
