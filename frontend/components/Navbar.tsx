'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Linkedin, Instagram } from 'lucide-react';

const navItems = [
  { label: 'home', href: '#hero' },
  { label: 'about', href: '#about' },
  { label: 'portfolio', href: '#projects' },
  { label: 'experience', href: '#experience' },
  { label: 'skills', href: '#skills' },
  { label: 'contact', href: '#contact' },
];

const topSocialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohit-kumar-1580a5423',
    icon: (
      <Linkedin className="w-4 h-4 text-[#0A66C2] fill-[#0A66C2]" />
    ),
    hoverBorder: 'hover:border-[#0A66C2]',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/916266747827?text=Hello%20Mohit%2C%20mujhe%20aapki%20service%20ke%20baare%20mein%20jaankari%20chahiye.',
    icon: (
      <svg className="w-4 h-4 fill-[#25D366]" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.25-1.115z" />
      </svg>
    ),
    hoverBorder: 'hover:border-[#25D366]',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/1l1__mohit__1l1?igsh=MXhoMDN1eDB0eXFwYg==',
    icon: (
      <Instagram className="w-4 h-4 text-[#E4405F]" />
    ),
    hoverBorder: 'hover:border-[#E4405F]',
  },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'h-16 bg-white/90 backdrop-blur-xl border-b border-borderLight shadow-brandCard'
          : 'h-20 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-2">
        {/* Top Left: Logo + Social Links */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <a
            href="#"
            className="flex items-center gap-2 font-heading font-extrabold text-2xl tracking-tight text-textPrimary hover:scale-105 transition-transform"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-purple flex items-center justify-center text-white font-bold text-base shadow-brandGlow">
              c
            </div>
            <span>brandfolio<span className="text-accentPurple">.</span></span>
          </a>

          {/* Social Badges */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-bgSecondary border border-borderLight">
            {topSocialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${social.name}`}
                aria-label={social.name}
                className={`p-1.5 sm:px-2.5 sm:py-1 rounded-full flex items-center gap-1 text-xs font-semibold border border-transparent ${social.hoverBorder} hover:bg-white hover:shadow-sm transition-all duration-300`}
              >
                {social.icon}
                <span className="hidden lg:inline text-textSecondary hover:text-textPrimary text-[11px]">
                  {social.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Center/Right Nav Pill Menu */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <ul className="flex items-center gap-6 list-none bg-bgSecondary/80 px-5 py-2 rounded-full border border-borderLight">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-xs font-semibold text-textSecondary hover:text-accentPurple transition-colors py-1"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Contact Pill CTA Button */}
          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-2.5 rounded-2xl text-xs font-bold text-white bg-gradient-purple shadow-brandGlow hover:scale-105 hover:shadow-purple-500/30 transition-all duration-300 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>contact</span>
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-textPrimary hover:text-accentPurple focus:outline-none shrink-0"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-white/98 backdrop-blur-2xl border-b border-borderLight flex flex-col justify-center items-center gap-6 px-6 animate-fadeIn z-50 overflow-y-auto">
          {/* Section links */}
          <div className="flex flex-col items-center gap-5 w-full">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-heading font-bold text-textPrimary hover:text-accentPurple transition-colors capitalize"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Top Social Links Bar */}
          <div className="flex items-center gap-3 py-4 px-6 rounded-2xl bg-bgSecondary border border-borderLight">
            {topSocialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-borderLight text-xs font-bold text-textPrimary hover:text-accentPurple"
              >
                {s.icon}
                <span>{s.name}</span>
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full max-w-xs text-center py-3 rounded-2xl text-sm font-bold text-white bg-gradient-purple shadow-brandGlow"
          >
            contact
          </a>
        </div>
      )}
    </header>
  );
};
