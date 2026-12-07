import { useEffect, useState } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoHighlights from './components/BentoHighlights';
import SkillsSection from './components/SkillsSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import ChatAssistant from './components/ChatAssistant';

export default function App() {
  const [isDark, setIsDark] = useState(true);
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
    <div className="bg-cyber-grid relative min-h-screen transition-colors duration-300">
      <ParticleCanvas isDark={isDark} />

      <Navbar
        isDark={isDark}
        toggleTheme={() => setIsDark((prev) => !prev)}
        onOpenChat={() => setIsChatOpen(true)}
      />

      <main>
        <Hero onOpenChat={() => setIsChatOpen(true)} />
        <BentoHighlights />
        <SkillsSection />
        <ExperienceTimeline />
        <ProjectsSection />
        <ContactSection />
      </main>

      <ChatAssistant isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
    </div>
  );
}
