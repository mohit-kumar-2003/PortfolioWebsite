'use client';

import React from 'react';
import { Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

const floatingButtons = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohit-kumar-1580a5423',
    tooltip: 'Connect on LinkedIn',
    bgColor: 'bg-[#0A66C2] hover:bg-[#084e96]',
    glowColor: 'shadow-[0_8px_20px_rgba(10,102,194,0.4)]',
    icon: <Linkedin className="w-5 h-5 text-white fill-white" />,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/916266747827?text=Hello%20Mohit%2C%20mujhe%20aapki%20service%20ke%20baare%20mein%20jaankari%20chahiye.',
    tooltip: 'Chat on WhatsApp',
    bgColor: 'bg-[#25D366] hover:bg-[#1eb956]',
    glowColor: 'shadow-[0_8px_20px_rgba(37,211,102,0.4)]',
    icon: (
      <div className="relative">
        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.25-1.115z" />
        </svg>
        {/* Active green status dot */}
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 border-2 border-[#25D366] rounded-full animate-pulse" />
      </div>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/1l1__mohit__1l1?igsh=MXhoMDN1eDB0eXFwYg==',
    tooltip: 'Follow on Instagram',
    bgColor: 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90',
    glowColor: 'shadow-[0_8px_20px_rgba(220,39,67,0.4)]',
    icon: <Instagram className="w-5 h-5 text-white" />,
  },
];

export const FloatingSocialButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex flex-col gap-3 items-center">
      {floatingButtons.map((btn) => (
        <div key={btn.name} className="relative group flex items-center">
          {/* Hover Tooltip Label */}
          <span className="absolute right-14 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
            {btn.tooltip}
          </span>

          {/* Circular Floating Action Button */}
          <a
            href={btn.href}
            target="_blank"
            rel="noopener noreferrer"
            title={btn.tooltip}
            aria-label={btn.name}
            className={`w-12 h-12 rounded-full ${btn.bgColor} ${btn.glowColor} flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:-translate-x-1 active:scale-95`}
          >
            {btn.icon}
          </a>
        </div>
      ))}
    </div>
  );
};
