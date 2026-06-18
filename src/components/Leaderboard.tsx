"use client";

import { useEffect, useState } from 'react';
import { Search, Trophy, Medal, Star, ShieldAlert, Award, TrendingUp, Users } from 'lucide-react';
import { Player } from '@/lib/db';

export default function Leaderboard() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data = await res.json();
        setPlayers(data);
      }
    } catch (err) {
      console.error('Error fetching leaderboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredPlayers = players.filter((player) =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const advantages = [
    { 
      title: 'National Recognition', 
      desc: "Benchmark your skills on India's official, unified robotics leaderboard.", 
      icon: Award, 
      color: 'text-primary' 
    },
    { 
      title: 'Fair Judging', 
      desc: 'Compete with confidence under standardized, expert-led evaluation protocols.', 
      icon: ShieldAlert, 
      color: 'text-secondary' 
    },
    { 
      title: 'Career Ops', 
      desc: 'Bridge the gap between arena victories and top-tier tech placements and sponsors.', 
      icon: TrendingUp, 
      color: 'text-purple-500' 
    },
    { 
      title: 'High-Energy Eco', 
      desc: 'Join a nationwide community of elite innovators, mentors, and robotics athletes.', 
      icon: Users, 
      color: 'text-emerald-500' 
    },
  ];

  return (
    <section id="leaderboard" className="py-24 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-secondary tracking-widest uppercase mb-3 glow-text-secondary">
            League Ranks
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
            Why Register? The League Advantage
          </h3>
          <div className="w-12 h-1 bg-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Advantages */}
          <div className="lg:col-span-5 space-y-8">
            {advantages.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-white/[0.02] border border-transparent hover:border-white/5 transition-all duration-300">
                  <div className="flex-shrink-0 mt-1">
                    <div className="p-2.5 bg-slate-950 rounded-lg border border-white/5">
                      <Icon className={`h-5 w-5 ${adv.color}`} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white uppercase tracking-wider mb-1">
                      {adv.title}
                    </h4>
                    <p className="text-sm text-text-muted font-light leading-relaxed">
                      {adv.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Leaderboard Widget */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl border border-white/5 p-6 relative overflow-hidden shadow-2xl">
              {/* Leaderboard Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500 animate-pulse" />
                  <h4 className="text-lg font-bold text-white uppercase tracking-wider">
                    Live Leaderboard
                  </h4>
                </div>
                
                {/* Search Bar */}
                <div className="relative w-full sm:w-64">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-text-muted" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search player/team..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs text-white bg-slate-950/70 border border-white/10 rounded-lg focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>

              {/* Leaderboard Entries */}
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-secondary"></div>
                </div>
              ) : filteredPlayers.length === 0 ? (
                <div className="text-center py-12 text-text-muted text-sm">
                  No competitors found matching your search.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {filteredPlayers.map((player, idx) => {
                    const isTop3 = player.rank <= 3;
                    const medalColors = [
                      'text-yellow-500 bg-yellow-500/10 border-yellow-500/30 shadow-[0_0_10px_rgba(234,179,8,0.15)]',
                      'text-slate-300 bg-slate-300/10 border-slate-300/30',
                      'text-amber-600 bg-amber-600/10 border-amber-600/30',
                    ];
                    
                    return (
                      <div
                        key={player.id}
                        className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                          isTop3 
                            ? 'bg-slate-950/70 border-white/10' 
                            : 'bg-slate-950/30 border-transparent hover:border-white/5'
                        }`}
                      >
                        {/* Rank and Name */}
                        <div className="flex items-center gap-4">
                          {/* Rank badge */}
                          {isTop3 ? (
                            <div className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-sm ${medalColors[player.rank - 1]}`}>
                              <Medal className="h-4 w-4" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-lg bg-slate-950 border border-white/5 flex items-center justify-center font-semibold text-xs text-text-muted">
                              {player.rank}
                            </div>
                          )}
                          
                          {/* Competitor details */}
                          <div>
                            <span className="text-sm font-semibold text-white tracking-wide block">
                              {player.name}
                            </span>
                            <span className="text-[10px] text-text-muted flex items-center gap-1">
                              <Star className="h-2.5 w-2.5 text-secondary fill-secondary" />
                              Arena Athlete
                            </span>
                          </div>
                        </div>

                        {/* Points */}
                        <div className="text-right">
                          <span className="text-sm font-extrabold text-white font-mono block tracking-wider">
                            {player.points.toLocaleString()}
                          </span>
                          <span className="text-[9px] text-text-muted uppercase font-bold tracking-widest">
                            Points
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
