import React from 'react';
import { Code2, Database, Cpu, Sparkles, Layout, Server, Terminal, Layers } from 'lucide-react';

interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'ai';
  icon: React.ReactNode;
}

const skillsRow1: SkillItem[] = [
  { name: 'React.js', category: 'frontend', icon: <Layout className="w-3.5 h-3.5 text-[#d97746]" /> },
  { name: 'TypeScript', category: 'frontend', icon: <Code2 className="w-3.5 h-3.5 text-[#e28755]" /> },
  { name: 'Node.js', category: 'backend', icon: <Server className="w-3.5 h-3.5 text-[#d97746]" /> },
  { name: 'Python', category: 'backend', icon: <Terminal className="w-3.5 h-3.5 text-[#e28755]" /> },
  { name: 'FastAPI', category: 'backend', icon: <Server className="w-3.5 h-3.5 text-[#d97746]" /> },
  { name: 'PostgreSQL', category: 'database', icon: <Database className="w-3.5 h-3.5 text-[#e28755]" /> },
];

const skillsRow2: SkillItem[] = [
  { name: 'Supabase', category: 'database', icon: <Database className="w-3.5 h-3.5 text-[#d97746]" /> },
  { name: 'PL/SQL', category: 'database', icon: <Database className="w-3.5 h-3.5 text-[#d97746]" /> },
  { name: 'PHP', category: 'backend', icon: <Server className="w-3.5 h-3.5 text-[#e28755]" /> },
  { name: 'Next.js', category: 'frontend', icon: <Layers className="w-3.5 h-3.5 text-[#d97746]" /> },
  { name: 'REST APIs', category: 'backend', icon: <Terminal className="w-3.5 h-3.5 text-[#d97746]" /> },
  { name: 'Tailwind CSS', category: 'frontend', icon: <Layout className="w-3.5 h-3.5 text-[#e28755]" /> },

];

export const SkillsMarquee: React.FC = () => {
  return (
    <section className="relative w-full py-20 bg-[#16060a] border-y border-ivory-100/10 overflow-hidden select-none">

      {/* Left & Right Cinematic Edge Dissolves */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-44 bg-gradient-to-r from-[#16060a] to-transparent z-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-44 bg-gradient-to-l from-[#16060a] to-transparent z-20" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 mb-8 flex items-center justify-between">
        <span className="font-mono text-xs text-[#d97746] tracking-[0.25em] uppercase font-medium">
          — my skills &bull;
        </span>
      </div>

      {/* ROW 1: Scrolling Marquee Left */}
      <div className="relative w-full overflow-hidden group/m1 py-2.5">
        <div className="flex w-max gap-4 sm:gap-6 animate-marquee-left group-hover/m1:[animation-play-state:paused] items-center">
          {[...skillsRow1, ...skillsRow1, ...skillsRow1, ...skillsRow1].map((skill, index) => (
            <div
              key={`s1-${index}`}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#200b11]/85 border border-ivory-100/12 hover:border-[#d97746]/60 shadow-lg backdrop-blur-md transition-all duration-300 group cursor-default"
            >
              <span className="p-1 rounded-full bg-black/40 border border-ivory-100/10 group-hover:border-[#d97746]/50 transition-colors">
                {skill.icon}
              </span>
              <span className="font-mono text-xs sm:text-sm tracking-wider uppercase text-ivory-200 group-hover:text-white font-medium whitespace-nowrap">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ROW 2: Scrolling in Opposite Direction Right */}
      <div className="relative w-full overflow-hidden group/m2 py-2.5 mt-2">
        <div className="flex w-max gap-4 sm:gap-6 animate-marquee-right group-hover/m2:[animation-play-state:paused] items-center">
          {[...skillsRow2, ...skillsRow2, ...skillsRow2, ...skillsRow2].map((skill, index) => (
            <div
              key={`s2-${index}`}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#1b080e]/90 border border-ivory-100/12 hover:border-[#d97746]/60 shadow-lg backdrop-blur-md transition-all duration-300 group cursor-default"
            >
              <span className="p-1 rounded-full bg-black/40 border border-ivory-100/10 group-hover:border-[#d97746]/50 transition-colors">
                {skill.icon}
              </span>
              <span className="font-mono text-xs sm:text-sm tracking-wider uppercase text-ivory-300 group-hover:text-white font-medium whitespace-nowrap">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};


