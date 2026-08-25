import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { FilmGrain } from './components/FilmGrain';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { SkillsMarquee } from './components/SkillsMarquee';
import { ContactSection } from './components/ContactSection';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-oxblood-950 text-ivory-100 font-sans selection:bg-ember-500/30 selection:text-ivory-50">
      {/* Cinematic Film Texture & Vignette */}
      <FilmGrain />

      {/* Vercel Analytics Tracking */}
      <Analytics />

      {/* Smooth Cursor Follower & Ember Aura */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Cinematic Flow */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SelectedWorkSection />
        <SkillsMarquee />
        <ContactSection />
      </main>
    </div>
  );
};

export default App;