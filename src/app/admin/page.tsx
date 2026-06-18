"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  ShieldAlert, ArrowLeft, Users, Shield, Trophy, 
  Trash2, UserPlus, Save, RefreshCw, Calendar, 
  MapPin, Plus, Play, CheckCircle2, Download
} from 'lucide-react';
import { Registration, Player, Match, Event } from '@/lib/db';

type TabType = 'registrations' | 'leaderboard' | 'bracket' | 'events';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('registrations');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  
  // Loading states
  const [loadingRegs, setLoadingRegs] = useState(true);
  const [loadingPlayers, setLoadingPlayers] = useState(true);
  const [loadingMatches, setLoadingMatches] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(true);

  // Form states
  const [newPlayerName, setNewPlayerName] = useState('');
  const [newPlayerPoints, setNewPlayerPoints] = useState('');
  const [editingPoints, setEditingPoints] = useState<Record<string, string>>({});
  
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventLocation, setNewEventLocation] = useState('');
  const [newEventCategory, setNewEventCategory] = useState('Lrn-In');

  useEffect(() => {
    fetchRegistrations();
    fetchLeaderboard();
    fetchMatches();
    fetchEvents();
  }, []);

  // API Callers
  const fetchRegistrations = async () => {
    setLoadingRegs(true);
    try {
      const res = await fetch('/api/register');
      if (res.ok) setRegistrations(await res.json());
    } catch (err) { console.error(err); }
    setLoadingRegs(false);
  };

  const fetchLeaderboard = async () => {
    setLoadingPlayers(true);
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data: Player[] = await res.json();
        setPlayers(data);
        // Initialize editing state
        const initialEdits: Record<string, string> = {};
        data.forEach(p => {
          initialEdits[p.id] = p.points.toString();
        });
        setEditingPoints(initialEdits);
      }
    } catch (err) { console.error(err); }
    setLoadingPlayers(false);
  };

  const fetchMatches = async () => {
    setLoadingMatches(true);
    try {
      const res = await fetch('/api/matches');
      if (res.ok) setMatches(await res.json());
    } catch (err) { console.error(err); }
    setLoadingMatches(false);
  };

  const fetchEvents = async () => {
    setLoadingEvents(true);
    try {
      const res = await fetch('/api/events');
      if (res.ok) setEvents(await res.json());
    } catch (err) { console.error(err); }
    setLoadingEvents(false);
  };

  // Actions
  const deleteRegistration = async (id: string) => {
    if (!confirm('Are you sure you want to delete this application?')) return;
    try {
      const res = await fetch(`/api/register?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchRegistrations();
    } catch (err) { console.error(err); }
  };

  const addPlayer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayerName || !newPlayerPoints) return;
    try {
      const res = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newPlayerName, points: parseInt(newPlayerPoints) })
      });
      if (res.ok) {
        setNewPlayerName('');
        setNewPlayerPoints('');
        fetchLeaderboard();
      }
    } catch (err) { console.error(err); }
  };

  const savePlayerPoints = async (id: string) => {
    const pointsStr = editingPoints[id];
    if (pointsStr === undefined || isNaN(parseInt(pointsStr))) return;
    try {
      const res = await fetch('/api/leaderboard', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, points: parseInt(pointsStr) })
      });
      if (res.ok) fetchLeaderboard();
    } catch (err) { console.error(err); }
  };

  const deletePlayer = async (id: string) => {
    if (!confirm('Remove competitor from leaderboard?')) return;
    try {
      const res = await fetch(`/api/leaderboard?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchLeaderboard();
    } catch (err) { console.error(err); }
  };

  const addEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDate || !newEventLocation || !newEventCategory) return;
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newEventTitle,
          date: newEventDate,
          location: newEventLocation,
          category: newEventCategory
        })
      });
      if (res.ok) {
        setNewEventTitle('');
        setNewEventDate('');
        setNewEventLocation('');
        fetchEvents();
      }
    } catch (err) { console.error(err); }
  };

  const deleteEvent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    try {
      const res = await fetch(`/api/events?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchEvents();
    } catch (err) { console.error(err); }
  };

  const updateMatchScores = async (matchId: string, updates: Partial<Omit<Match, 'id'>>) => {
    try {
      const res = await fetch('/api/matches', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: matchId, ...updates })
      });
      if (res.ok) {
        fetchMatches();
        // Also fetch leaderboard in case team status updates leaderboard rank points
        fetchLeaderboard();
      }
    } catch (err) { console.error(err); }
  };

  // CSV Exporter for applicant registrations
  const exportRegistrationsToCSV = () => {
    if (registrations.length === 0) return;
    const headers = ['ID', 'Type', 'Name', 'Location', 'Applied At'];
    const rows = registrations.map(r => [
      r.id,
      r.type.toUpperCase(),
      r.name,
      r.location,
      new Date(r.createdAt).toLocaleString()
    ]);
    
    const csvContent = [headers.join(','), ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `botleague_registrations_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Counter stats
  const countType = (type: 'judge' | 'volunteer' | 'member') => 
    registrations.filter(r => r.type === type).length;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-10 pb-20">
      {/* Background cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 space-y-8">
        
        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <Link 
              href="/" 
              className="p-2 bg-slate-900 rounded-lg border border-white/5 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <span className="text-[10px] font-extrabold text-primary tracking-widest uppercase flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5 text-primary" />
                Recruiter Portal
              </span>
              <h1 className="text-2xl font-black text-white uppercase tracking-tight mt-1">
                Bot League Admin Dashboard
              </h1>
            </div>
          </div>
          
          <button 
            onClick={() => {
              fetchRegistrations();
              fetchLeaderboard();
              fetchMatches();
              fetchEvents();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs bg-slate-900 border border-white/5 rounded-lg text-slate-300 hover:text-white hover:border-slate-800 transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reload Data
          </button>
        </div>

        {/* ================= STATS CARDS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel rounded-xl p-4 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Judges Applied</span>
              <span className="text-2xl font-bold text-white mt-1 block">{countType('judge')}</span>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
              <Shield className="h-5 w-5 text-primary" />
            </div>
          </div>

          <div className="glass-panel rounded-xl p-4 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Volunteers</span>
              <span className="text-2xl font-bold text-white mt-1 block">{countType('volunteer')}</span>
            </div>
            <div className="p-3 bg-secondary/10 rounded-lg border border-secondary/20">
              <Users className="h-5 w-5 text-secondary" />
            </div>
          </div>

          <div className="glass-panel rounded-xl p-4 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Community Members</span>
              <span className="text-2xl font-bold text-white mt-1 block">{countType('member')}</span>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
              <Users className="h-5 w-5 text-purple-500" />
            </div>
          </div>

          <div className="glass-panel rounded-xl p-4 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Leaderboard Players</span>
              <span className="text-2xl font-bold text-white mt-1 block">{players.length}</span>
            </div>
            <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
              <Trophy className="h-5 w-5 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* ================= TAB CONTROLS ================= */}
        <div className="flex border-b border-white/5 gap-2 overflow-x-auto pb-px">
          {(['registrations', 'leaderboard', 'bracket', 'events'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3.5 text-xs font-bold uppercase tracking-wider border-b-2 -mb-px transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'border-primary text-primary glow-text-primary bg-primary/5' 
                  : 'border-transparent text-text-muted hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ================= TAB PANELS ================= */}
        <div className="min-h-[400px]">
          
          {/* 1. REGISTRATIONS PANEL */}
          {activeTab === 'registrations' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-white uppercase tracking-wider">
                  Ecosystem Applicants
                </h2>
                {registrations.length > 0 && (
                  <button 
                    onClick={exportRegistrationsToCSV}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                )}
              </div>

              {loadingRegs ? (
                <div className="flex justify-center items-center py-20">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
                </div>
              ) : registrations.length === 0 ? (
                <div className="glass-panel rounded-xl p-12 text-center text-text-muted text-sm border border-white/5">
                  No applicants registered yet.
                </div>
              ) : (
                <div className="glass-panel rounded-xl border border-white/5 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-white/5">
                      <thead className="bg-slate-950">
                        <tr>
                          <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Type</th>
                          <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Name</th>
                          <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Location</th>
                          <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Date Applied</th>
                          <th className="px-6 py-4 text-right text-[10px] font-bold text-text-muted uppercase tracking-widest">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 bg-slate-900/30">
                        {registrations.map((reg) => (
                          <tr key={reg.id} className="hover:bg-white/[0.01] transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide ${
                                reg.type === 'judge' 
                                  ? 'bg-primary/10 text-primary border border-primary/20' 
                                  : reg.type === 'volunteer' 
                                    ? 'bg-secondary/15 text-secondary border border-secondary/20' 
                                    : 'bg-purple-500/10 text-purple-500 border border-purple-500/20'
                              }`}>
                                {reg.type}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-white">
                              {reg.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                              {reg.location}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-xs text-text-muted">
                              {new Date(reg.createdAt).toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-xs">
                              <button 
                                onClick={() => deleteRegistration(reg.id)}
                                className="text-red-400 hover:text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. LEADERBOARD PANEL */}
          {activeTab === 'leaderboard' && (
            <div className="space-y-8">
              {/* Add Competitor Form */}
              <div className="glass-panel rounded-xl p-5 border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <UserPlus className="h-4 w-4 text-secondary" />
                  Add New Competitor
                </h3>
                <form onSubmit={addPlayer} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div>
                    <label className="text-[10px] text-text-muted uppercase tracking-wider block mb-1">Competitor Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Robot Knights" 
                      value={newPlayerName}
                      onChange={(e) => setNewPlayerName(e.target.value)}
                      className="w-full px-3 py-2 text-xs text-white bg-slate-950 border border-white/10 rounded-lg focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-text-muted uppercase tracking-wider block mb-1">Initial Points</label>
                    <input 
                      type="number" 
                      required
                      placeholder="e.g. 150000" 
                      value={newPlayerPoints}
                      onChange={(e) => setNewPlayerPoints(e.target.value)}
                      className="w-full px-3 py-2 text-xs text-white bg-slate-950 border border-white/10 rounded-lg focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="cyber-button-primary py-2.5 text-xs font-bold uppercase tracking-wider"
                  >
                    Add Competitor
                  </button>
                </form>
              </div>

              {/* Leaderboard Competitors Table */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Manage Competitors
                </h3>

                {loadingPlayers ? (
                  <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
                  </div>
                ) : players.length === 0 ? (
                  <div className="glass-panel rounded-xl p-12 text-center text-text-muted text-sm border border-white/5">
                    No competitors found.
                  </div>
                ) : (
                  <div className="glass-panel rounded-xl border border-white/5 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-white/5">
                        <thead className="bg-slate-950">
                          <tr>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Rank</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Competitor</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Points Score</th>
                            <th className="px-6 py-4 text-right text-[10px] font-bold text-text-muted uppercase tracking-widest">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 bg-slate-900/30">
                          {players.map((player) => (
                            <tr key={player.id} className="hover:bg-white/[0.01] transition-colors">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-secondary">
                                #{player.rank}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-white">
                                {player.name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  <input 
                                    type="number"
                                    value={editingPoints[player.id] || ''}
                                    onChange={(e) => setEditingPoints(prev => ({ ...prev, [player.id]: e.target.value }))}
                                    className="px-2 py-1 text-xs text-white bg-slate-950 border border-white/10 rounded w-28 focus:outline-none focus:border-secondary"
                                  />
                                  <button 
                                    onClick={() => savePlayerPoints(player.id)}
                                    className="p-1.5 bg-secondary/15 hover:bg-secondary/35 text-secondary border border-secondary/20 rounded-md transition-colors"
                                    title="Save Points"
                                  >
                                    <Save className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-xs">
                                <button 
                                  onClick={() => deletePlayer(player.id)}
                                  className="text-red-400 hover:text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. BRACKET PANEL */}
          {activeTab === 'bracket' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">
                Manage Tournament Bracket
              </h2>

              {loadingMatches ? (
                <div className="flex justify-center items-center py-20">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {matches.map((match) => {
                    const isCompleted = match.status === 'COMPLETED';
                    const isLive = match.status === 'LIVE';

                    return (
                      <div 
                        key={match.id}
                        className={`glass-panel rounded-xl p-5 border border-white/5 flex flex-col justify-between ${
                          isLive ? 'border-secondary/40 shadow-[0_0_15px_rgba(0,240,255,0.1)]' : ''
                        }`}
                      >
                        <div>
                          {/* Top Row */}
                          <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/5">
                            <span className="text-xs font-bold text-white uppercase">{match.label}</span>
                            <span className="text-[10px] font-mono text-slate-500">{match.id.toUpperCase()}</span>
                          </div>

                          {/* Status Select */}
                          <div className="mb-4">
                            <label className="text-[9px] text-text-muted uppercase tracking-wider block mb-1">Status</label>
                            <select 
                              value={match.status}
                              onChange={(e) => updateMatchScores(match.id, { status: e.target.value as any })}
                              className="w-full px-2 py-1.5 text-xs text-white bg-slate-950 border border-white/10 rounded-md focus:outline-none focus:border-secondary"
                            >
                              <option value="UPCOMING">UPCOMING</option>
                              <option value="LIVE">LIVE</option>
                              <option value="COMPLETED">COMPLETED</option>
                            </select>
                          </div>

                          {/* Team 1 Score Input */}
                          <div className="space-y-2 mb-3">
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-slate-300 font-semibold">{match.team1 || 'TBD'}</span>
                              <input 
                                type="number"
                                placeholder="Score"
                                value={match.score1 !== null ? match.score1 : ''}
                                onChange={(e) => updateMatchScores(match.id, { 
                                  score1: e.target.value !== '' ? parseInt(e.target.value) : null 
                                })}
                                className="px-2 py-1 text-xs text-white bg-slate-950 border border-white/10 rounded w-16 text-right focus:outline-none focus:border-secondary"
                              />
                            </div>
                          </div>

                          {/* Team 2 Score Input */}
                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-slate-300 font-semibold">{match.team2 || 'TBD'}</span>
                              <input 
                                type="number"
                                placeholder="Score"
                                value={match.score2 !== null ? match.score2 : ''}
                                onChange={(e) => updateMatchScores(match.id, { 
                                  score2: e.target.value !== '' ? parseInt(e.target.value) : null 
                                })}
                                className="px-2 py-1 text-xs text-white bg-slate-950 border border-white/10 rounded w-16 text-right focus:outline-none focus:border-secondary"
                              />
                            </div>
                          </div>

                          {/* Winner Select (Shown on completed status) */}
                          {isCompleted && (
                            <div className="mb-2">
                              <label className="text-[9px] text-text-muted uppercase tracking-wider block mb-1">Declare Winner</label>
                              <select 
                                value={match.winner || ''}
                                onChange={(e) => updateMatchScores(match.id, { winner: e.target.value || null })}
                                className="w-full px-2 py-1.5 text-xs text-white bg-slate-950 border border-white/10 rounded-md focus:outline-none focus:border-secondary font-bold text-success"
                              >
                                <option value="">Select Winner...</option>
                                {match.team1 && <option value={match.team1}>{match.team1}</option>}
                                {match.team2 && <option value={match.team2}>{match.team2}</option>}
                              </select>
                            </div>
                          )}
                        </div>

                        {/* Summary Status */}
                        <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-text-muted">
                          <span className="flex items-center gap-1">
                            {isLive && <Play className="h-3 w-3 text-secondary animate-pulse" />}
                            {isCompleted && <CheckCircle2 className="h-3 w-3 text-success" />}
                            {match.status}
                          </span>
                          {match.winner && <span className="font-semibold text-success">Winner: {match.winner}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 4. EVENTS PANEL */}
          {activeTab === 'events' && (
            <div className="space-y-8">
              {/* Add Event Form */}
              <div className="glass-panel rounded-xl p-5 border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-secondary" />
                  Create New Arena Event
                </h3>
                <form onSubmit={addEvent} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-text-muted uppercase tracking-wider block mb-1">Event Title</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Hyderabad Regionals" 
                      value={newEventTitle}
                      onChange={(e) => setNewEventTitle(e.target.value)}
                      className="w-full px-3 py-2 text-xs text-white bg-slate-950 border border-white/10 rounded-lg focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-text-muted uppercase tracking-wider block mb-1">Date</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. 12/12/26" 
                      value={newEventDate}
                      onChange={(e) => setNewEventDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs text-white bg-slate-950 border border-white/10 rounded-lg focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-text-muted uppercase tracking-wider block mb-1">Location</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. RRC Hyderabad" 
                      value={newEventLocation}
                      onChange={(e) => setNewEventLocation(e.target.value)}
                      className="w-full px-3 py-2 text-xs text-white bg-slate-950 border border-white/10 rounded-lg focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-text-muted uppercase tracking-wider block mb-1">Category</label>
                    <select 
                      value={newEventCategory}
                      onChange={(e) => setNewEventCategory(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-white/10 rounded-lg focus:outline-none focus:border-secondary"
                    >
                      <option value="Lrn-In">Lrn-In</option>
                      <option value="Champs">Champs</option>
                      <option value="Expo">Expo</option>
                    </select>
                  </div>
                  <button 
                    type="submit" 
                    className="cyber-button-primary sm:col-span-4 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <Plus className="h-4 w-4" />
                    Create Event
                  </button>
                </form>
              </div>

              {/* Event Listings Table */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Manage Events
                </h3>

                {loadingEvents ? (
                  <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
                  </div>
                ) : events.length === 0 ? (
                  <div className="glass-panel rounded-xl p-12 text-center text-text-muted text-sm border border-white/5">
                    No scheduled events found.
                  </div>
                ) : (
                  <div className="glass-panel rounded-xl border border-white/5 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-white/5">
                        <thead className="bg-slate-950">
                          <tr>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Category</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Title</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Date</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-text-muted uppercase tracking-widest">Location</th>
                            <th className="px-6 py-4 text-right text-[10px] font-bold text-text-muted uppercase tracking-widest">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 bg-slate-900/30">
                          {events.map((event) => (
                            <tr key={event.id} className="hover:bg-white/[0.01] transition-colors">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-primary/10 text-primary border border-primary/20 tracking-wider">
                                  {event.category}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-white uppercase tracking-tight">
                                {event.title}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                                {event.date}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted flex items-center gap-1 mt-1">
                                <MapPin className="h-4 w-4 text-secondary" />
                                {event.location}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-xs">
                                <button 
                                  onClick={() => deleteEvent(event.id)}
                                  className="text-red-400 hover:text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
