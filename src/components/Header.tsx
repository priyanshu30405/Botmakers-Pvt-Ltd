"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShieldAlert, Cpu } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Events', href: '#events' },
    { name: 'Programs', href: '#programs' },
    { name: 'Community', href: '#community' },
    { name: 'Leaderboard', href: '#leaderboard' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border-color bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-primary/10 rounded-lg border border-primary/20 group-hover:border-primary/50 transition-colors">
                <Cpu className="h-6 w-6 text-primary animate-pulse" />
              </div>
              <span className="text-xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-primary">
                BOT<span className="text-primary glow-text-primary">LEAGUE</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-primary transition-colors tracking-wide uppercase relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/admin" 
              className="text-xs font-semibold text-secondary hover:text-white px-3 py-2 border border-secondary/30 rounded-md hover:bg-secondary/15 transition-all flex items-center gap-1.5"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              ADMIN DASHBOARD
            </Link>
            
            <a href="#register" className="cyber-button-primary px-5 py-2.5 text-xs">
              REGISTER NOW
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-border-color bg-background/95 backdrop-blur-lg animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border-color">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-semibold text-slate-300 hover:text-primary hover:bg-slate-800 transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-2 border-t border-border-color px-3 flex flex-col gap-3">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center text-sm font-semibold text-secondary px-3 py-3 border border-secondary/30 rounded-md hover:bg-secondary/10 transition-all flex items-center justify-center gap-2"
              >
                <ShieldAlert className="h-4 w-4" />
                ADMIN DASHBOARD
              </Link>
              <a
                href="#register"
                onClick={() => setMobileMenuOpen(false)}
                className="cyber-button-primary text-center py-3 text-sm"
              >
                REGISTER NOW
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
