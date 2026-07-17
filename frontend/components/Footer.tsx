'use client';

import React from 'react';
import { Linkedin, Instagram, ArrowUp } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohit-kumar-1580a5423',
    icon: (
      <Linkedin className="w-4 h-4 text-[#0A66C2] fill-[#0A66C2]" />
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/916266747827?text=Hello%20Mohit%2C%20mujhe%20aapki%20service%20ke%20baare%20mein%20jaankari%20chahiye.',
    icon: (
      <svg className="w-4 h-4 fill-[#25D366]" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.25-1.115z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/1l1__mohit__1l1?igsh=MXhoMDN1eDB0eXFwYg==',
    icon: (
      <Instagram className="w-4 h-4 text-[#E4405F]" />
    ),
  },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-borderLight bg-white py-12 relative">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 font-heading font-extrabold text-xl text-textPrimary">
          <div className="w-7 h-7 rounded-full bg-gradient-purple flex items-center justify-center text-white font-bold text-sm shadow-brandGlow">
            c
          </div>
          <span>brandfolio<span className="text-accentPurple">.</span></span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-textMuted text-center font-mono">
          &copy; {new Date().getFullYear()} Mohit Shah. Designed & Engineered with Next.js & Node.js.
        </p>

        {/* Social Icons & Back to top */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-2xl bg-bgSecondary border border-borderLight text-textSecondary hover:text-accentPurple hover:border-accentPurple hover:scale-110 transition-all duration-300"
                aria-label={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-2xl bg-gradient-purple text-white hover:shadow-brandGlow hover:-translate-y-1 transition-all duration-300"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
