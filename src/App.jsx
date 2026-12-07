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
import AdminPage from './components/AdminPage';

function PortfolioShell() {
  const [isDark, setIsDark] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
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

  if (isAdminOpen) {
    return <AdminPage onClose={closeAdmin} />;
  }

  return (
    <div className="relative min-h-screen bg-white text-[#212529] transition-colors duration-300 dark:bg-[#070b14] dark:text-slate-100">
      <Aurora />

      {hasLocalDraft && (
        <div className="bg-[#fff3e0] px-4 py-1.5 text-center text-xs font-medium text-[#c7500a] border-b border-[#ffe0b2]">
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
        title="Admin Edit Page"
        aria-label="Open Admin Edit Page"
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
