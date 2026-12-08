import { useEffect, useState } from 'react';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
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

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <PortfolioDataProvider>
      <div className="relative min-h-screen bg-white text-[#212529] transition-colors duration-300 dark:bg-[#070b14] dark:text-slate-100">
        <Aurora />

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
          <ContactSection />
        </main>

        <ChatAssistant isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      </div>
    </PortfolioDataProvider>
  );
}
