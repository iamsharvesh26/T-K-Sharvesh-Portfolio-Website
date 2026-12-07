import { useEffect, useState } from 'react';
import { Settings } from 'lucide-react';
import { PortfolioDataProvider, usePortfolioData } from './context/PortfolioDataContext';
import Aurora from './components/reactbits/Aurora';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TimelineSection from './components/TimelineSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import ProjectsSection from './components/ProjectsSection';
import AwardsSection from './components/AwardsSection';
import SkillsSection from './components/SkillsSection';
import LeadershipSection from './components/LeadershipSection';
import ContactSection from './components/ContactSection';
import ChatAssistant from './components/ChatAssistant';
import AdminLogin from './components/AdminLogin';
import AdminPage from './components/AdminPage';

const ADMIN_SESSION_KEY = 'ks_portfolio_owner_session_v1';

function readStoredSession() {
  try {
    const raw =
      sessionStorage.getItem(ADMIN_SESSION_KEY) ||
      localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.token && parsed?.username ? parsed : null;
  } catch {
    return null;
  }
}

function PortfolioShell() {
  const [isDark, setIsDark] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [authSession, setAuthSession] = useState(readStoredSession);
  const [isAdminOpen, setIsAdminOpen] = useState(() => {
    return (
      window.location.hash === '#admin' ||
      new URLSearchParams(window.location.search).get('admin') === '1'
    );
  });
  const { hasLocalDraft } = usePortfolioData();

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAdmin = () => {
    setIsAdminOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleAuthSuccess = ({ username, token, rememberDevice }) => {
    const session = { username, token };
    setAuthSession(session);
    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    if (rememberDevice) {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    }
  };

  const handleLogout = () => {
    setAuthSession(null);
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    localStorage.removeItem(ADMIN_SESSION_KEY);
    localStorage.removeItem('ks_portfolio_gh_config_v1');
  };

  if (isAdminOpen) {
    if (!authSession) {
      return <AdminLogin onAuthenticated={handleAuthSuccess} onBack={closeAdmin} />;
    }
    return (
      <AdminPage
        onClose={closeAdmin}
        authSession={authSession}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-white text-[#212529] transition-colors duration-300 dark:bg-[#070b14] dark:text-slate-100">
      <Aurora />

      {hasLocalDraft && (
        <div className="border-b border-[#ffe0b2] bg-[#fff3e0] px-4 py-1.5 text-center text-xs font-medium text-[#c7500a]">
          Local Preview Active —{' '}
          <button type="button" onClick={openAdmin} className="font-bold underline">
            Open Admin Edit Page
          </button>{' '}
          to publish these edits live to GitHub Pages for all visitors.
        </div>
      )}

      <Navbar
        isDark={isDark}
        toggleTheme={() => setIsDark((prev) => !prev)}
        onOpenChat={() => setIsChatOpen(true)}
      />

      <main>
        <Hero onOpenChat={() => setIsChatOpen(true)} />
        <TimelineSection />
        <ExperienceTimeline />
        <ProjectsSection />
        <AwardsSection />
        <SkillsSection isDark={isDark} />
        <LeadershipSection />
        <ContactSection onOpenAdmin={openAdmin} />
      </main>

      {/* Bottom-left subtle Admin Gear button matching reference #ownerBtn */}
      <button
        type="button"
        onClick={openAdmin}
        title="Owner Admin Login"
        aria-label="Open Owner Admin Login"
        className="fixed left-4 bottom-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#c7500a] text-white shadow-lg transition hover:scale-105 hover:bg-[#0d3b6e]"
      >
        <Settings className="h-5 w-5" />
      </button>

      <ChatAssistant isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioDataProvider>
      <PortfolioShell />
    </PortfolioDataProvider>
  );
}
