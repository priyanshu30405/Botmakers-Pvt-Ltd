"use client";

import { useState, useEffect } from 'react';
import Bracket from './Bracket';
import { Calendar, MapPin, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Event } from '@/lib/db';

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/events');
      if (res.ok) {
        const data = await res.json();
        setEvents(data);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  const pastResults = [
    { name: 'Bengaluru Regionals (2025)', winner: 'Team Aether', runnerUp: 'Gears of War', prize: '₹2,00,000' },
    { name: 'Delhi Nationals (2025)', winner: 'Byte Bots', runnerUp: 'Robo Slayers', prize: '₹5,00,000' },
    { name: 'Mumbai Clash (2025)', winner: 'Metal Head', runnerUp: 'Apex Warriors', prize: '₹1,50,000' },
  ];

  return (
    <section id="events" className="py-24 relative overflow-hidden bg-slate-950/20">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3 glow-text-primary">
            Tournaments Hub
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
            Competitions & Events
          </h3>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Outer Grid for Bracket & List */}
        <div className="space-y-16">
          
          {/* 1. Live Now Section */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b border-white/5">
              <div>
                <span className="text-xs font-extrabold text-secondary tracking-widest uppercase flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                  Live Now
                </span>
                <h4 className="text-2xl font-black text-white mt-1 uppercase tracking-tight">
                  Bengaluru Regionals 2026
                </h4>
              </div>
              <a 
                href="#register" 
                className="text-xs font-semibold text-secondary hover:text-white px-3 py-2 border border-secondary/30 rounded-md hover:bg-secondary/10 transition-all flex items-center gap-1"
              >
                Watch Stream
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Render the bracket */}
            <Bracket />
          </div>

          {/* 2. Upcoming Events & Past Results Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Upcoming Events Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-5 w-5 text-primary" />
                <h4 className="text-xl font-bold uppercase text-white tracking-wide">
                  Upcoming Arena Events
                </h4>
              </div>

              {loading ? (
                <div className="flex justify-center items-center h-48">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
                </div>
              ) : events.length === 0 ? (
                <div className="glass-panel rounded-xl p-8 text-center text-text-muted text-sm border border-white/5">
                  No upcoming events scheduled. Check back soon!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {events.map((event) => (
                    <div 
                      key={event.id}
                      className="glass-panel glass-panel-hover rounded-xl p-5 border border-white/5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary uppercase tracking-wider">
                            {event.category}
                          </span>
                          <span className="text-[10px] font-bold text-text-muted">
                            {event.date}
                          </span>
                        </div>
                        <h5 className="text-lg font-bold text-white uppercase tracking-tight mb-4">
                          {event.title}
                        </h5>
                        <div className="flex items-center gap-1.5 text-text-muted text-xs mb-6">
                          <MapPin className="h-4 w-4 text-secondary" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                      
                      <a 
                        href="#register" 
                        className="cyber-button-primary text-center py-2.5 text-[10px] font-bold uppercase tracking-wider block"
                      >
                        Register to attend
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Past Results Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-5 w-5 text-secondary" />
                <h4 className="text-xl font-bold uppercase text-white tracking-wide">
                  Past Season Results
                </h4>
              </div>

              <div className="glass-panel rounded-xl p-5 border border-white/5 space-y-4">
                {pastResults.map((result, idx) => (
                  <div 
                    key={idx}
                    className="p-3 bg-slate-950/45 rounded-lg border border-white/5 flex flex-col gap-2 relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-[11px] font-bold text-white uppercase tracking-wide">
                        {result.name}
                      </span>
                      <span className="text-[10px] font-extrabold text-secondary">
                        {result.prize} Pool
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-text-muted">
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-success" />
                        <span>Winner: <strong className="text-white font-medium">{result.winner}</strong></span>
                      </div>
                      <span className="text-[10px]">Runner Up: {result.runnerUp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
