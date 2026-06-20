'use client';

import { HiOutlineHeart } from 'react-icons/hi2';
import Logo from './Logo';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 bg-background">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        {/* Logo */}
        <a href="#" className="cursor-pointer hover:opacity-90 transition-opacity">
          <Logo />
        </a>

        {/* Links */}
        <nav className="flex gap-8 flex-wrap justify-center">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted cursor-pointer transition-colors duration-200 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-xs text-muted flex items-center gap-1.5">
          © {new Date().getFullYear()} VENI_VIDI_EXPLOIT. Built with
          <HiOutlineHeart className="w-3.5 h-3.5 text-[#EF4444]" />
        </p>
      </div>
    </footer>
  );
}
