"use client";

import { useState } from 'react';
import { UserCheck, MapPin, CheckCircle, Shield, HandHelping, Landmark } from 'lucide-react';

export default function RegisterForms() {
  const cards = [
    {
      type: 'judge',
      title: 'Become A Judge',
      desc: 'Evaluate matches, enforce standardized league regulations, and maintain fair play.',
      icon: Shield,
      color: 'border-primary/20 hover:border-primary/50 text-primary focus:border-primary',
      btnBg: 'bg-primary hover:bg-primary-hover shadow-primary/25'
    },
    {
      type: 'volunteer',
      title: 'Volunteer',
      desc: 'Help manage local events, coordinate arenas, and support technical crew setups.',
      icon: HandHelping,
      color: 'border-secondary/20 hover:border-secondary/50 text-secondary focus:border-secondary',
      btnBg: 'bg-secondary hover:bg-secondary-hover text-slate-950 font-bold shadow-secondary/25'
    },
    {
      type: 'member',
      title: 'Community Member',
      desc: 'Join local chapters, participate in discussions, and gain entry to offline watch parties.',
      icon: Landmark,
      color: 'border-purple-500/20 hover:border-purple-500/50 text-purple-500 focus:border-purple-500',
      btnBg: 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/25'
    }
  ] as const;

  const [formsData, setFormsData] = useState<Record<string, { name: string; location: string }>>({
    judge: { name: '', location: '' },
    volunteer: { name: '', location: '' },
    member: { name: '', location: '' },
  });

  const [status, setStatus] = useState<Record<string, 'idle' | 'loading' | 'success' | 'error'>>({
    judge: 'idle',
    volunteer: 'idle',
    member: 'idle',
  });

  const handleInputChange = (type: string, field: 'name' | 'location', value: string) => {
    setFormsData(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value
      }
    }));
  };

  const handleSubmit = async (e: React.FormEvent, type: 'judge' | 'volunteer' | 'member') => {
    e.preventDefault();
    const data = formsData[type];
    if (!data.name || !data.location) return;

    setStatus(prev => ({ ...prev, [type]: 'loading' }));

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          name: data.name,
          location: data.location
        })
      });

      if (res.ok) {
        setStatus(prev => ({ ...prev, [type]: 'success' }));
        setFormsData(prev => ({
          ...prev,
          [type]: { name: '', location: '' }
        }));
        // Reset success state after 4 seconds
        setTimeout(() => {
          setStatus(prev => ({ ...prev, [type]: 'idle' }));
        }, 4000);
      } else {
        setStatus(prev => ({ ...prev, [type]: 'error' }));
      }
    } catch (err) {
      console.error(err);
      setStatus(prev => ({ ...prev, [type]: 'error' }));
    }
  };

  return (
    <section id="register" className="py-24 relative overflow-hidden bg-slate-900/10 border-t border-white/5">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3 glow-text-primary">
            Ecosystem Registry
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
            Join The Ecosystem
          </h3>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* 3 Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            const currentStatus = status[card.type];
            const currentData = formsData[card.type];

            return (
              <div 
                key={card.type}
                className={`glass-panel rounded-2xl p-6 border flex flex-col justify-between transition-all duration-300 ${card.color} bg-slate-950/45`}
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-slate-950 rounded-xl border border-white/5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="text-lg font-bold text-white uppercase tracking-wider">
                      {card.title}
                    </h4>
                  </div>
                  <p className="text-xs text-text-muted font-light leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                {/* Form or Success Screen */}
                {currentStatus === 'success' ? (
                  <div className="py-8 text-center flex flex-col items-center gap-3 animate-in zoom-in-95 duration-200">
                    <div className="w-12 h-12 rounded-full bg-success/15 border border-success/30 flex items-center justify-center text-success mb-2">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-bold text-white uppercase tracking-wider">
                      Application Submitted!
                    </span>
                    <p className="text-[11px] text-text-muted px-4 font-light">
                      Thank you for applying. Our operations team will contact you via email shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleSubmit(e, card.type)} className="space-y-4">
                    {/* Name Field */}
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <UserCheck className="h-4 w-4 text-text-muted" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Enter full name"
                        value={currentData.name}
                        disabled={currentStatus === 'loading'}
                        onChange={(e) => handleInputChange(card.type, 'name', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 text-xs text-white bg-slate-950/80 border border-white/10 rounded-xl focus:outline-none focus:border-white/30 disabled:opacity-50 transition-colors"
                      />
                    </div>

                    {/* Location Field */}
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <MapPin className="h-4 w-4 text-text-muted" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Enter city/location"
                        value={currentData.location}
                        disabled={currentStatus === 'loading'}
                        onChange={(e) => handleInputChange(card.type, 'location', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 text-xs text-white bg-slate-950/80 border border-white/10 rounded-xl focus:outline-none focus:border-white/30 disabled:opacity-50 transition-colors"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={currentStatus === 'loading' || !currentData.name || !currentData.location}
                      className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-[1px] hover:shadow-lg ${card.btnBg}`}
                    >
                      {currentStatus === 'loading' ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="animate-spin rounded-full h-3 w-3 border-t border-white" />
                          Processing...
                        </span>
                      ) : (
                        'Sign Up'
                      )}
                    </button>
                    {currentStatus === 'error' && (
                      <p className="text-[10px] text-red-500 text-center font-semibold mt-2">
                        Failed to submit. Please check connection and try again.
                      </p>
                    )}
                  </form>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
