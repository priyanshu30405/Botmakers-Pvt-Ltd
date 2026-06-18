import fs from 'fs';
import path from 'path';

export interface Registration {
  id: string;
  type: 'judge' | 'volunteer' | 'member';
  name: string;
  location: string;
  createdAt: string;
}

export interface Player {
  id: string;
  rank: number;
  name: string;
  points: number;
  createdAt: string;
}

export interface Match {
  id: string;
  stage: 'SEMIS' | 'FINALS';
  label: string;
  team1: string;
  score1: number | null;
  team2: string;
  score2: number | null;
  status: 'LIVE' | 'UPCOMING' | 'COMPLETED';
  winner: string | null;
  nextMatchId: string | null;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
}

interface DBStructure {
  registrations: Registration[];
  players: Player[];
  matches: Match[];
  events: Event[];
}

const DB_DIR = path.join(process.cwd(), 'src', 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

// Initial seed data based on Figma screenshots
const SEED_DATA: DBStructure = {
  registrations: [],
  players: [
    { id: 'p1', rank: 1, name: 'Priyanshu Singh', points: 508754, createdAt: new Date().toISOString() },
    { id: 'p2', rank: 2, name: 'Arnav Anand', points: 492110, createdAt: new Date().toISOString() },
    { id: 'p3', rank: 3, name: 'Priyanshu 30405', points: 485320, createdAt: new Date().toISOString() },
    { id: 'p4', rank: 4, name: 'RoboTech Elite', points: 412980, createdAt: new Date().toISOString() },
    { id: 'p5', rank: 5, name: 'Cyber Spark', points: 389450, createdAt: new Date().toISOString() },
    { id: 'p6', rank: 6, name: 'Mech Master', points: 365200, createdAt: new Date().toISOString() },
    { id: 'p7', rank: 7, name: 'Gear Grind', points: 310150, createdAt: new Date().toISOString() },
    { id: 'p8', rank: 8, name: 'Circuit Breaker', points: 295400, createdAt: new Date().toISOString() },
  ],
  matches: [
    {
      id: 'sf1',
      stage: 'SEMIS',
      label: 'Semi-Final 1',
      team1: 'Robo Knights',
      score1: 14,
      team2: 'Cyber Dragoon',
      score2: 18,
      status: 'COMPLETED',
      winner: 'Cyber Dragoon',
      nextMatchId: 'final',
    },
    {
      id: 'sf2',
      stage: 'SEMIS',
      label: 'Semi-Final 2',
      team1: 'Titan Gears',
      score1: 20,
      team2: 'Aero Sparks',
      score2: 12,
      status: 'COMPLETED',
      winner: 'Titan Gears',
      nextMatchId: 'final',
    },
    {
      id: 'final',
      stage: 'FINALS',
      label: 'Grand Final',
      team1: 'Cyber Dragoon',
      score1: null,
      team2: 'Titan Gears',
      score2: null,
      status: 'LIVE',
      winner: null,
      nextMatchId: null,
    },
  ],
  events: [
    {
      id: 'e1',
      title: 'Event in Mumbai',
      date: '11/11/26',
      location: 'RRC Mumbai',
      category: 'Lrn-In',
    },
    {
      id: 'e2',
      title: 'Event in Delhi',
      date: '11/11/26',
      location: 'RRC Delhi',
      category: 'Lrn-In',
    },
  ],
};

function ensureDB() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(SEED_DATA, null, 2), 'utf-8');
  }
}

export function readDB(): DBStructure {
  ensureDB();
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data) as DBStructure;
  } catch (error) {
    console.error('Error reading JSON database, returning seed data:', error);
    return SEED_DATA;
  }
}

export function writeDB(data: DBStructure): void {
  ensureDB();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Database helper operations
export const db = {
  // Registrations
  getRegistrations: () => readDB().registrations,
  addRegistration: (reg: Omit<Registration, 'id' | 'createdAt'>) => {
    const current = readDB();
    const newReg: Registration = {
      ...reg,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
    };
    current.registrations.push(newReg);
    writeDB(current);
    return newReg;
  },
  deleteRegistration: (id: string) => {
    const current = readDB();
    current.registrations = current.registrations.filter((r) => r.id !== id);
    writeDB(current);
  },

  // Players / Leaderboard
  getPlayers: () => {
    const players = readDB().players;
    // Sort descending by points, and assign ranks
    const sorted = [...players].sort((a, b) => b.points - a.points);
    return sorted.map((p, idx) => ({
      ...p,
      rank: idx + 1,
    }));
  },
  addPlayer: (name: string, points: number) => {
    const current = readDB();
    const newPlayer: Player = {
      id: Math.random().toString(36).substring(2, 9),
      rank: 0, // Assigned on read
      name,
      points,
      createdAt: new Date().toISOString(),
    };
    current.players.push(newPlayer);
    writeDB(current);
    return newPlayer;
  },
  updatePlayerPoints: (id: string, points: number) => {
    const current = readDB();
    const player = current.players.find((p) => p.id === id);
    if (player) {
      player.points = points;
      writeDB(current);
    }
    return player;
  },
  deletePlayer: (id: string) => {
    const current = readDB();
    current.players = current.players.filter((p) => p.id !== id);
    writeDB(current);
  },

  // Matches
  getMatches: () => readDB().matches,
  updateMatch: (id: string, matchUpdate: Partial<Omit<Match, 'id'>>) => {
    const current = readDB();
    const matchIdx = current.matches.findIndex((m) => m.id === id);
    if (matchIdx !== -1) {
      const match = current.matches[matchIdx];
      const updatedMatch = { ...match, ...matchUpdate };
      current.matches[matchIdx] = updatedMatch;

      // Handle brackets logic propagation:
      // If a match is completed and has a nextMatchId, update that next match
      if (updatedMatch.status === 'COMPLETED' && updatedMatch.winner && updatedMatch.nextMatchId) {
        const nextMatch = current.matches.find((m) => m.id === updatedMatch.nextMatchId);
        if (nextMatch) {
          // If this match is sf1, it populates team1 of the next match
          if (updatedMatch.id === 'sf1') {
            nextMatch.team1 = updatedMatch.winner;
          } else if (updatedMatch.id === 'sf2') {
            nextMatch.team2 = updatedMatch.winner;
          }
        }
      }

      writeDB(current);
      return updatedMatch;
    }
    return null;
  },

  // Events
  getEvents: () => readDB().events,
  addEvent: (title: string, date: string, location: string, category: string) => {
    const current = readDB();
    const newEvent: Event = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      date,
      location,
      category,
    };
    current.events.push(newEvent);
    writeDB(current);
    return newEvent;
  },
  deleteEvent: (id: string) => {
    const current = readDB();
    current.events = current.events.filter((e) => e.id !== id);
    writeDB(current);
  },
};
