"use client";

import { ChevronRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Cyber Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url('/images/hero_arena_bg.png')` }}
      />
      {/* Radial Gradient overlay to darken edges and focus center */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/65 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/50 z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-background/50 to-background z-10" />
      
      {/* Cyber Grid Pattern */}
      <div className="absolute inset-0 cyber-grid opacity-30 z-10 pointer-events-none" />
      
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none z-10" />

      {/* Decorative Neon Lines */}
      <div className="absolute left-0 right-0 top-20 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent z-15" />
      <div className="absolute left-0 right-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/20 to-transparent z-15" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20 pt-10">
        {/* Live status badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-pulse">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          <span className="text-xs font-semibold text-primary tracking-widest uppercase">
            Live Tournament: Bengaluru Regionals In Progress
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-none">
          <span className="block text-white">India's Ultimate</span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-secondary glow-text-primary mt-2">
            Robotics Arena
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-300 mb-10 tracking-wide font-light">
          Build. Compete. Rank. The National Ecosystem for robotics athletes. Benchmark your designs and climb the official leaderboards.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a href="#register" className="cyber-button-primary px-8 py-4 text-sm w-full sm:w-auto flex items-center justify-center gap-2">
            Create Account
            <ChevronRight className="h-4 w-4" />
          </a>
          <a href="#events" className="cyber-button-secondary px-8 py-4 text-sm w-full sm:w-auto flex items-center justify-center gap-2">
            <Play className="h-4 w-4 fill-secondary" />
            Explore Events
          </a>
        </div>

        {/* Mini stats or features overlay */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-24 pt-8 border-t border-white/5">
          <div className="text-center p-4">
            <p className="text-3xl md:text-4xl font-extrabold text-white glow-text-secondary">500+</p>
            <p className="text-xs text-text-muted uppercase tracking-wider mt-1">Teams Competing</p>
          </div>
          <div className="text-center p-4">
            <p className="text-3xl md:text-4xl font-extrabold text-white glow-text-primary">12+</p>
            <p className="text-xs text-text-muted uppercase tracking-wider mt-1">National Arenas</p>
          </div>
          <div className="text-center p-4">
            <p className="text-3xl md:text-4xl font-extrabold text-white glow-text-secondary">₹10L+</p>
            <p className="text-xs text-text-muted uppercase tracking-wider mt-1">Season Prize Pool</p>
          </div>
          <div className="text-center p-4">
            <p className="text-3xl md:text-4xl font-extrabold text-white glow-text-primary">24/7</p>
            <p className="text-xs text-text-muted uppercase tracking-wider mt-1">Live Leaderboard</p>
          </div>
        </div>
      </div>
    </section>
  );
}
