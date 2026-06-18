import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const registrations = db.getRegistrations();
    return NextResponse.json(registrations);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch registrations' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, name, location } = body;

    if (!type || !name || !location) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!['judge', 'volunteer', 'member'].includes(type)) {
      return NextResponse.json({ error: 'Invalid registration type' }, { status: 400 });
    }

    const newReg = db.addRegistration({ type, name, location });
    return NextResponse.json(newReg, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create registration' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing registration ID' }, { status: 400 });
    }

    db.deleteRegistration(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete registration' }, { status: 500 });
  }
}
