import React, { useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, Film } from 'lucide-react';

interface ProjectData {
  id: string;
  num: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  videoSrc: string;
  linkText: string;
}

const projects: ProjectData[] = [
  {
    id: 'les-dunes',
    num: '01',
    year: '2026',
    title: 'Les Dunes',
    subtitle: 'Cinematic restaurant vitrine',
    description: 'A desert restaurant introduced like a short film — scroll-driven scenes, a menu that unfolds, and a map that finds you.',
    tags: ['REACT', 'TYPESCRIPT', 'INTERSECTIONOBSERVER', 'PYTHON REST', 'SQLITE'],
    videoSrc: '/assets/les-dunes-demo.mp4',
    linkText: 'VIEW SOURCE',
  },
  {
    id: 'aura-drive',
    num: '02',
    year: '2026',
    title: 'Aura Drive',
    subtitle: 'Luxury rental platform + AI concierge',
    description: 'Full-stack booking for luxury vehicles: JWT auth, an admin backstage, card payments, PDF contracts and a Gemini/Claude concierge.',
    tags: ['REACT', 'NODE/EXPRESS', 'POSTGRESQL', 'SUPABASE', 'GEMINI + CLAUDE'],
    videoSrc: '/assets/aura-drive-demo.mp4',
    linkText: 'VIEW SOURCE',
  }
];

export const SelectedWorkSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full py-28 sm:py-36 px-8 sm:px-12 lg:px-16 bg-[#1b080d] border-t border-ivory-100/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="mb-4">
          <span className="font-mono text-xs text-[#d97746] tracking-[0.2em] uppercase">
            — MY WORK
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-ivory-100/10 mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-ivory-50 tracking-tight leading-[1.1]">
            Two builds, <br />
            <span className="italic font-normal text-[#d97746]">shot like films</span>.
          </h2>
          <p className="text-xs sm:text-sm text-ivory-300/80 font-light max-w-sm lg:text-right leading-relaxed">
            Both live on localhost for now — the footage below is the real thing, recorded frame by frame.
          </p>
        </div>

        {/* WORK CARDS / CADRES */}
        <div className="space-y-16 lg:space-y-20">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative rounded-2xl bg-[#16060a]/90 border border-ivory-100/12 hover:border-[#d97746]/50 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-all duration-500 backdrop-blur-md group/card"
            >
              {/* Card Top Film Frame Header Bar */}
              <div className="flex items-center justify-between pb-5 mb-8 border-b border-ivory-100/10 text-ivory-400 font-mono text-[11px] tracking-[0.2em] uppercase">
                <div className="flex items-center gap-2.5 text-ivory-300">
                  <Film className="w-3.5 h-3.5 text-[#d97746]" />
                  <span>SCENE {project.num} // {project.year} &bull; {project.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] tracking-widest text-ivory-400">24 FPS &bull; 4K</span>
                  <div className="flex items-center gap-1.5 ml-2">
                    <span className="w-2 h-2 rounded-full bg-ivory-100/20" />
                    <span className="w-2 h-2 rounded-full bg-ivory-100/20" />
                    <span className="w-2 h-2 rounded-full bg-[#d97746]/80" />
                  </div>
                </div>
              </div>

              {/* Main Card Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Text Column */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="font-mono text-xs text-[#d97746] tracking-[0.2em] mb-2 font-medium">
                    {project.num} &bull; {project.year}
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ivory-50 mb-1 group-hover/card:text-white transition-colors">
                    {project.title}
                  </h3>

                  <div className="font-serif italic text-base sm:text-lg text-[#d97746] mb-6">
                    {project.subtitle}
                  </div>

                  <p className="text-sm sm:text-base text-ivory-300/90 font-light leading-relaxed mb-8 max-w-md">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-tag-box">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Source Link */}
                  <div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-ivory-200 hover:text-[#d97746] transition-colors uppercase group/link"
                    >
                      <span>{project.linkText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform text-[#d97746]" />
                    </a>
                  </div>
                </div>

                {/* Video Column */}
                <div className="lg:col-span-7">
                  <VideoPreview videoSrc={project.videoSrc} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section >
  );
};

interface VideoPreviewProps {
  videoSrc: string;
}

const VideoPreview: React.FC<VideoPreviewProps> = ({ videoSrc }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.15;
      videoRef.current.play().catch(() => { });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current && videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#120508] border border-ivory-100/10 hover:border-[#d97746]/50 transition-all duration-500 shadow-2xl group cursor-pointer"
    >

      {/* Video Element */}
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover filter brightness-[0.92] contrast-[1.04] group-hover:brightness-100 transition-all duration-500"
      />

      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none group-hover:opacity-30 transition-opacity" />

      {/* Top Right Action Icons */}
      <div className="absolute top-4 right-4 flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleFullscreen}
          className="p-1.5 rounded-md bg-black/60 backdrop-blur-md border border-ivory-100/10 text-ivory-200 hover:text-[#d97746] hover:border-[#d97746]/50 transition-colors cursor-pointer"
          title="Fullscreen"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center "HOVER TO ROLL" Badge */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className={`px-4 py-2 rounded border border-ivory-100/20 bg-black/75 backdrop-blur-md font-mono text-[11px] tracking-[0.25em] text-ivory-200 uppercase transition-all duration-300 ${isHovered ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}>
          HOVER TO ROLL
        </div>
      </div>

    </div>
  );
};