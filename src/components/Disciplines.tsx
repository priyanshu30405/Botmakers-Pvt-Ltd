"use client";

import { Award, Zap, ShieldAlert, Target, Compass, Flame } from 'lucide-react';

export default function Disciplines() {
  const disciplines = [
    { 
      title: 'Robo Race', 
      desc: 'Obstacle track navigation where speed and durability decide the champion.', 
      weight: 'Max 5kg', 
      control: 'Manual RC', 
      glow: 'shadow-[0_0_15px_rgba(255,42,95,0.1)] hover:border-primary', 
      icon: Zap,
      color: 'text-primary'
    },
    { 
      title: 'Line Follower', 
      desc: 'Autonomous micro-robots tracking high-speed lines with extreme precision.', 
      weight: 'Max 1.5kg', 
      control: 'Autonomous', 
      glow: 'shadow-[0_0_15px_rgba(0,240,255,0.1)] hover:border-secondary', 
      icon: Compass,
      color: 'text-secondary'
    },
    { 
      title: 'RC Racing', 
      desc: 'Off-road and tarmac radio-controlled cars racing in professional time trials.', 
      weight: 'Max 3kg', 
      control: 'Manual RC', 
      glow: 'shadow-[0_0_15px_rgba(112,0,255,0.1)] hover:border-purple-500', 
      icon: Target,
      color: 'text-purple-500'
    },
    { 
      title: 'FPV Drone Racing', 
      desc: 'First-Person-View drone racing through indoor neon gates at blazing speeds.', 
      weight: 'Max 800g', 
      control: 'FPV Remote', 
      glow: 'shadow-[0_0_15px_rgba(16,185,129,0.1)] hover:border-emerald-500', 
      icon: Award,
      color: 'text-emerald-500'
    },
    { 
      title: 'Robo Hockey', 
      desc: 'Team match of hockey robots passing, dribbling, and scoring in real-time.', 
      weight: 'Max 4kg', 
      control: 'Manual/Hybrid', 
      glow: 'shadow-[0_0_15px_rgba(245,158,11,0.1)] hover:border-amber-500', 
      icon: ShieldAlert,
      color: 'text-amber-500'
    },
    { 
      title: 'Robo War', 
      desc: 'Ultimate metal clash inside a steel-enclosed bulletproof fighting arena.', 
      weight: '8kg to 60kg', 
      control: 'Manual RC', 
      glow: 'shadow-[0_0_20px_rgba(239,68,68,0.15)] hover:border-red-500 hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]', 
      icon: Flame,
      color: 'text-red-500'
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-white/5">
      {/* Background cyber grid lines */}
      <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3 glow-text-primary">
            Sports Disciplines
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
            Competition Arenas
          </h3>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Disciplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {disciplines.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className={`glass-panel rounded-2xl p-6 border border-white/5 transition-all duration-300 ${item.glow} hover:-translate-y-1 group`}
              >
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className={`p-3 bg-slate-950 rounded-xl border border-white/5 group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-6 w-6 ${item.color}`} />
                  </div>
                  <span className="text-[10px] font-mono text-slate-600">DISC-0{idx+1}</span>
                </div>

                {/* Content */}
                <h4 className="text-xl font-bold text-white uppercase tracking-wider mb-3 group-hover:text-white transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-text-muted font-light leading-relaxed mb-6 h-12 overflow-hidden">
                  {item.desc}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 text-xs">
                  <div>
                    <span className="text-text-muted block text-[10px] uppercase tracking-wider">Weight Class</span>
                    <span className="text-slate-300 font-semibold">{item.weight}</span>
                  </div>
                  <div>
                    <span className="text-text-muted block text-[10px] uppercase tracking-wider">Control Scheme</span>
                    <span className="text-slate-300 font-semibold">{item.control}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
