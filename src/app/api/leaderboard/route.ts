import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const players = db.getPlayers();
    return NextResponse.json(players);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch leaderboard' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, points } = body;

    if (!name || points === undefined) {
      return NextResponse.json({ error: 'Missing name or points' }, { status: 400 });
    }

    const newPlayer = db.addPlayer(name, parseInt(points));
    return NextResponse.json(newPlayer, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add player' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, points } = body;

    if (!id || points === undefined) {
      return NextResponse.json({ error: 'Missing id or points' }, { status: 400 });
    }

    const updatedPlayer = db.updatePlayerPoints(id, parseInt(points));
    if (!updatedPlayer) {
      return NextResponse.json({ error: 'Player not found' }, { status: 404 });
    }

    return NextResponse.json(updatedPlayer);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update player points' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing player ID' }, { status: 400 });
    }

    db.deletePlayer(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete player' }, { status: 500 });
  }
}
