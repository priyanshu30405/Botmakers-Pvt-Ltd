"use client";

import Link from 'next/link';
import { ShieldAlert, Cpu } from 'lucide-react';

export default function Footer() {
  const sponsors = [
    { name: 'NIT Delhi', code: 'NIT-D' },
    { name: 'INDIAN BIT', code: 'I-BIT' },
    { name: 'NIT Silchar', code: 'NIT-S' },
    { name: 'ROBO CORP', code: 'RC-1' },
    { name: 'IIT Bombay', code: 'IIT-B' },
    { name: 'STEEL WORKS', code: 'SW-2' },
  ];

  const quickLinks = [
    { name: 'The Arena', href: '#events' },
    { name: 'Episodes', href: '#episodes' },
    { name: 'National Rankings', href: '#leaderboard' },
    { name: 'Programs', href: '#programs' },
    { name: 'Rulebooks', href: '#rulebooks' },
    { name: 'Join the Team', href: '#register' },
    { name: 'Sponsorships', href: '#sponsors' },
    { name: 'Help Center', href: '#help' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'Legal', href: '#legal' },
  ];

  const socials = [
    { 
      svg: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163c-.05-.733-.18-1.293-.37-1.854a3.016 3.016 0 0 0-2.122-2.12c-.56-.19-1.12-.32-1.853-.37C18.397 1.77 15.6 1.75 12 1.75s-6.397.02-7.153.07c-.733.05-1.293.18-1.854.37a3.02 3.02 0 0 0-2.122 2.12c-.19.56-.32 1.12-.37 1.854-.05.755-.07 3.553-.07 7.152s.02 6.398.07 7.153c.05.733.18 1.293.37 1.854a3.02 3.02 0 0 0 2.122 2.12c.56.19 1.12.32 1.854.37.756.05 3.553.07 7.153.07s6.397-.02 7.153-.07c.733-.05 1.293-.18 1.854-.37a3.016 3.016 0 0 0 2.122-2.12c.19-.56.32-1.12.37-1.854.05-.755.07-3.553.07-7.153s-.02-6.397-.07-7.152zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ), 
      href: 'https://youtube.com', 
      label: 'YouTube' 
    },
    { 
      svg: (
        <svg className="h-4 w-4 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      ), 
      href: 'https://instagram.com', 
      label: 'Instagram' 
    },
    { 
      svg: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ), 
      href: 'https://facebook.com', 
      label: 'Facebook' 
    },
    { 
      svg: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ), 
      href: 'https://twitter.com', 
      label: 'Twitter' 
    },
  ];

  return (
    <footer id="sponsors" className="relative overflow-hidden bg-slate-950 border-t border-white/5 pt-20 pb-12">
      {/* Decorative glows */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* ================= SPONSORS GRID ================= */}
        <div className="space-y-8 pb-12 border-b border-white/5">
          <div className="text-center">
            <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block mb-2">
              Supported By
            </span>
            <h4 className="text-lg font-black text-slate-300 uppercase tracking-wider">
              Ecosystem Partners & Sponsors
            </h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {sponsors.map((sp, idx) => (
              <div 
                key={idx}
                className="glass-panel rounded-xl p-4 border border-white/5 flex flex-col items-center justify-center h-20 transition-all duration-300 hover:border-slate-700/60 hover:bg-white/[0.02] group"
              >
                <span className="text-xs font-extrabold text-slate-400 group-hover:text-white transition-colors tracking-wide uppercase">
                  {sp.name}
                </span>
                <span className="text-[8px] font-mono text-slate-600 group-hover:text-primary tracking-widest mt-1">
                  {sp.code}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= MAIN FOOTER CONTENT ================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Description */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                <Cpu className="h-5 w-5 text-primary" />
              </div>
              <span className="text-lg font-black tracking-wider text-white uppercase">
                BOT<span className="text-primary">LEAGUE</span>
              </span>
            </div>
            <p className="text-xs text-text-muted font-light leading-relaxed max-w-sm">
              India's premier arena for competitive robotics. Establishing standardized regulations, ranking systems, and career pathways for engineering talent.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socials.map((social, idx) => {
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-slate-700 transition-all flex items-center justify-center"
                  >
                    {social.svg}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-8 space-y-4">
            <h5 className="text-sm font-bold text-white uppercase tracking-wider">
              Quick Links
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
              {quickLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="text-xs text-text-muted hover:text-primary transition-colors tracking-wide"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* ================= COPYRIGHT / META ================= */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5 text-[10px] text-slate-600">
          <div>
            &copy; {new Date().getFullYear()} BotMakers Pvt Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="hover:text-secondary flex items-center gap-1">
              <ShieldAlert className="h-3 w-3" />
              Recruiter Access (Admin Dashboard)
            </Link>
            <span className="text-slate-800">|</span>
            <span>Made for the BotMakers Selection Committee</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
