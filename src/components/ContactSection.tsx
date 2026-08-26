import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactInfo {
  id: string;
  label: string;
  value: string;
  displayValue: string;
  href: string;
  icon: React.ReactNode;
  actionText: string;
}

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0-.02-3.34 1.67 1.67 0 0 0 .02 3.34M7.86 18.5V10.13H5.07V18.5h2.79z" />
  </svg>
);

const contactChannels: ContactInfo[] = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'meriemachour755@gmail.com',
    displayValue: 'meriemachour755@gmail.com',
    href: 'mailto:meriemachour755@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Opening%20Scene',
    icon: <Mail className="w-4 h-4" />,
    actionText: 'Compose Email',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'https://www.linkedin.com/in/meriem-achour-0525682b0/',
    displayValue: 'linkedin.com/in/meriem-achour',
    href: 'https://www.linkedin.com/in/meriem-achour-0525682b0/',
    icon: <LinkedInIcon className="w-4 h-4" />,
    actionText: 'View Profile',
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: '+216 94961279',
    displayValue: '+216 94961279',
    href: 'tel:+21694961279',
    icon: <Phone className="w-4 h-4" />,
    actionText: 'Direct Call / WhatsApp',
  },
];

export const ContactSection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);

    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.85 },
      colors: ['#d97746', '#e28755', '#f4ede2'],
    });

    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section
      id="contact"
      className="relative w-full pt-16 sm:pt-20 pb-16 px-8 sm:px-12 lg:px-16 ..."
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">

        {/* Section Label */}
        <div className="mb-4">
          <span className="font-mono text-xs text-[#d97746] tracking-[0.25em] uppercase">
            — CONTACT
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-ivory-50 tracking-tight leading-[1.05] mb-8">
          Let's shoot <br />
          <span className="italic font-normal text-[#e28755]">your opening scene</span>.
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-ivory-300 font-light max-w-2xl mx-auto leading-relaxed mb-16">
          Restaurants, boutiques, ateliers... if your brand has an atmosphere, it deserves a website that plays it back.
        </p>

        {/* Contact Details Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl mb-24 text-left">
          {contactChannels.map((channel) => (
            <div
              key={channel.id}
              className="p-6 sm:p-7 rounded-xl bg-[#200b11]/85 border border-ivory-100/12 hover:border-[#d97746]/50 shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] text-[#d97746] tracking-[0.2em] uppercase font-medium">
                    {channel.label}
                  </span>
                  <div className="text-ivory-400 group-hover:text-[#d97746] transition-colors">
                    {channel.icon}
                  </div>
                </div>

                <div className="font-serif text-base sm:text-lg text-ivory-100 mb-2 truncate group-hover:text-white transition-colors">
                  {channel.displayValue}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-ivory-100/10 flex items-center justify-between">
                <a
                  href={channel.href}
                  target={channel.id === 'linkedin' ? '_blank' : undefined}
                  rel={channel.id === 'linkedin' ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-ivory-300 hover:text-[#d97746] transition-colors"
                >
                  <span>{channel.actionText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={(e) => handleCopy(channel.id, channel.value, e)}
                  className="p-1.5 rounded bg-black/40 hover:bg-[#d97746]/20 text-ivory-400 hover:text-[#d97746] transition-colors border border-ivory-100/10"
                  title="Copy to clipboard"
                >
                  {copiedId === channel.id ? (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-[#d97746]">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Footer */}
        <div className="pt-16 border-t border-ivory-100/10 w-full flex flex-col items-center justify-center">
          <span className="font-serif font-light text-3xl sm:text-4xl tracking-[0.25em] text-ivory-100">
            MERIEM ACHOUR
          </span>
          <p className="font-mono text-xs text-ivory-400 tracking-[0.25em] uppercase mt-3">
            CODE-DRIVEN &bull; STORY-LED // TUNISIA &copy; {new Date().getFullYear()}
          </p>
        </div>

      </div>
    </section>
  );
};

