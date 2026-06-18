"use client";

import { Hammer, Globe, Trophy, Users, ShieldAlert, Award, TrendingUp, Briefcase } from 'lucide-react';

export default function Pillars() {
  const steps = [
    { num: '01', title: 'Build Your Team', desc: 'Gather mechanical, software, and electrical talent.', icon: Hammer },
    { num: '02', title: 'Compete Across India', desc: 'Participate in regional qualifiers and arena matches.', icon: Globe },
    { num: '03', title: 'Earn Ranking & Value', desc: 'Accumulate points on the nationwide leaderboard.', icon: Trophy },
    { num: '04', title: 'Join The League', desc: 'Sign professional athlete deals and career options.', icon: Users },
  ];

  const pillars = [
    { num: '1', title: 'Structured Events', desc: 'From local qualifiers to a year-round national competitive season with standard rules.', icon: Award },
    { num: '2', title: 'Digital Identity', desc: 'Your professional robotics legacy and match history, tracked and verified on-chain.', icon: ShieldAlert },
    { num: '3', title: 'National Ranking', desc: 'Benchmark your skills and engineering prowess against the best minds in India.', icon: TrendingUp },
    { num: '4', title: 'Career Pathway', desc: 'Bridge the gap between arena victories and top-tier tech placements and sponsorships.', icon: Briefcase },
  ];

  const categories = [
    { title: 'Mini Makers', desc: 'Where Creativity Meets Logic', age: 'Ages 8-12', color: 'border-yellow-500/30 hover:border-yellow-500 text-yellow-500' },
    { title: 'Junior Innovators', desc: 'Engineering & Strategy Fundamentals', age: 'Ages 12-15', color: 'border-cyan-500/30 hover:border-cyan-500 text-cyan-500' },
    { title: 'Young Engineers', desc: 'Advanced Robotics & Autonomous Control', age: 'Ages 15-18', color: 'border-green-500/30 hover:border-green-500 text-green-500' },
    { title: 'Robo Minds', desc: 'Elite Professional Sports & Robotics', age: 'Ages 18+', color: 'border-primary/30 hover:border-primary text-primary' },
  ];

  return (
    <section id="programs" className="py-24 relative overflow-hidden bg-slate-900/10">
      {/* Visual background lines */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-28">
        
        {/* ================= SECTION 1: USER JOURNEY ================= */}
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-xs font-bold text-secondary tracking-widest uppercase mb-3 glow-text-secondary">
              User Journey
            </h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
              Your Path To The League
            </h3>
            <div className="w-12 h-1 bg-secondary mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connection line for desktop */}
            <div className="hidden md:block absolute top-16 left-16 right-16 h-0.5 bg-gradient-to-r from-secondary/20 via-primary/25 to-secondary/20 z-0" />

            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-slate-950 border-2 border-slate-800 group-hover:border-secondary transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] relative mb-6">
                    <Icon className="h-8 w-8 text-slate-400 group-hover:text-secondary transition-colors" />
                    <span className="absolute -bottom-2 right-0 bg-secondary/15 text-secondary border border-secondary/20 font-black text-[10px] w-6 h-6 flex items-center justify-center rounded-full">
                      {step.num}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-2 group-hover:text-secondary transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-sm text-text-muted px-4 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION 2: WHAT IS BOT LEAGUE ================= */}
        <div className="space-y-16">
          <div className="text-center">
            <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
              What Is Botleague?
            </h3>
            <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx} 
                  className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <span className="text-sm font-bold text-slate-700">0{pillar.num}</span>
                    </div>
                    <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-3">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-text-muted font-light leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION 3: CATEGORIES ================= */}
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-xs font-bold text-secondary tracking-widest uppercase mb-3 glow-text-secondary">
              Skill Divisions
            </h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
              League Categories
            </h3>
            <div className="w-12 h-1 bg-secondary mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => (
              <div 
                key={idx}
                className={`glass-panel border rounded-2xl p-6 flex flex-col justify-between h-64 transition-all duration-300 ${category.color} hover:bg-slate-900/35 hover:-translate-y-1`}
              >
                <div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-950/80 uppercase tracking-widest border border-white/5">
                    {category.age}
                  </span>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight mt-6 mb-2">
                    {category.title}
                  </h4>
                  <p className="text-sm text-text-muted font-light">
                    {category.desc}
                  </p>
                </div>
                
                <a 
                  href="#register" 
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider hover:opacity-85"
                >
                  Learn More 
                  <span>&rarr;</span>
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
