"use client";

import { useEffect, useState } from 'react';
import { Trophy, Tv, CheckCircle2, AlertCircle } from 'lucide-react';
import { Match } from '@/lib/db';

export default function Bracket() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const res = await fetch('/api/matches');
      if (res.ok) {
        const data = await res.json();
        setMatches(data);
      }
    } catch (err) {
      console.error('Error fetching matches:', err);
    } finally {
      setLoading(false);
    }
  };

  const getMatchById = (id: string) => matches.find(m => m.id === id);

  const sf1 = getMatchById('sf1');
  const sf2 = getMatchById('sf2');
  const final = getMatchById('final');

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-primary"></div>
      </div>
    );
  }

  const RenderMatchBox = ({ match }: { match: Match | undefined }) => {
    if (!match) return null;

    const isLive = match.status === 'LIVE';
    const isCompleted = match.status === 'COMPLETED';

    return (
      <div className={`relative glass-panel rounded-lg p-4 w-72 transition-all duration-300 border-l-4 ${
        isLive 
          ? 'border-l-secondary border-secondary/40 shadow-[0_0_15px_rgba(0,240,255,0.15)] bg-slate-900/90' 
          : isCompleted 
            ? 'border-l-success border-border-color' 
            : 'border-l-slate-700 border-border-color opacity-70'
      }`}>
        {/* Match Header */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
            {match.label}
          </span>
          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-widest ${
            isLive 
              ? 'bg-secondary/15 text-secondary animate-pulse' 
              : isCompleted 
                ? 'bg-success/15 text-success' 
                : 'bg-slate-800 text-slate-400'
          }`}>
            {isLive && <Tv className="h-2.5 w-2.5" />}
            {isCompleted && <CheckCircle2 className="h-2.5 w-2.5" />}
            {match.status}
          </span>
        </div>

        {/* Teams & Scores */}
        <div className="space-y-2.5">
          {/* Team 1 */}
          <div className={`flex justify-between items-center p-2 rounded-md ${
            isCompleted && match.winner === match.team1 
              ? 'bg-success/10 border border-success/20' 
              : 'bg-slate-950/45'
          }`}>
            <span className={`text-xs font-semibold ${
              isCompleted && match.winner === match.team1 ? 'text-white' : 'text-slate-300'
            }`}>
              {match.team1 || 'TBD'}
            </span>
            <span className={`text-xs font-extrabold px-2 py-0.5 rounded ${
              isCompleted && match.winner === match.team1 
                ? 'bg-success/20 text-success' 
                : 'bg-slate-900 text-text-muted'
            }`}>
              {match.score1 !== null ? match.score1 : '-'}
            </span>
          </div>

          {/* Team 2 */}
          <div className={`flex justify-between items-center p-2 rounded-md ${
            isCompleted && match.winner === match.team2 
              ? 'bg-success/10 border border-success/20' 
              : 'bg-slate-950/45'
          }`}>
            <span className={`text-xs font-semibold ${
              isCompleted && match.winner === match.team2 ? 'text-white' : 'text-slate-300'
            }`}>
              {match.team2 || 'TBD'}
            </span>
            <span className={`text-xs font-extrabold px-2 py-0.5 rounded ${
              isCompleted && match.winner === match.team2 
                ? 'bg-success/20 text-success' 
                : 'bg-slate-900 text-text-muted'
            }`}>
              {match.score2 !== null ? match.score2 : '-'}
            </span>
          </div>
        </div>

        {/* Winner Highlight */}
        {isCompleted && match.winner && (
          <div className="mt-3 flex items-center justify-center gap-1 bg-success/5 border border-success/10 rounded-md py-1 text-[10px] text-success font-semibold tracking-wider uppercase">
            <Trophy className="h-3 w-3" />
            Winner: {match.winner}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative py-12 flex flex-col items-center select-none overflow-x-auto min-w-full">
      {/* Outer Bracket Wrapper */}
      <div className="flex items-center justify-center gap-16 min-w-[700px] py-6 px-4">
        
        {/* Column 1: Semi-Finals */}
        <div className="flex flex-col gap-12 relative">
          
          {/* Semi Final 1 */}
          <div className="relative">
            <RenderMatchBox match={sf1} />
            {/* Horizontal Line Connector to the right */}
            <div className="absolute top-1/2 -right-8 w-8 h-[2px] bg-slate-700 z-0" />
            <div className="absolute top-1/2 -right-8 w-[2px] h-[78px] bg-slate-700 z-0" />
          </div>

          {/* Semi Final 2 */}
          <div className="relative">
            <RenderMatchBox match={sf2} />
            {/* Horizontal Line Connector to the right */}
            <div className="absolute top-1/2 -right-8 w-8 h-[2px] bg-slate-700 z-0" />
            <div className="absolute bottom-1/2 -right-8 w-[2px] h-[78px] bg-slate-700 z-0" />
          </div>

        </div>

        {/* Connector Intermediate Node */}
        <div className="relative -ml-16 mr-8">
          {/* Horizontal line from the joint to the Final */}
          <div className="w-8 h-[2px] bg-slate-700" />
        </div>

        {/* Column 2: Final */}
        <div className="relative flex flex-col justify-center">
          <div className="relative">
            <RenderMatchBox match={final} />
            {/* Visual Indicator of Final */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <Trophy className="h-5 w-5 text-yellow-500 filter drop-shadow-[0_0_8px_rgba(234,179,8,0.4)] animate-bounce" />
              <span className="text-[10px] text-yellow-500 font-extrabold tracking-widest uppercase">
                Grand Finale
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
