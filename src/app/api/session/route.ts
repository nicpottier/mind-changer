import { NextRequest, NextResponse } from 'next/server';
import { getOrCreateUserId, createChatSession } from '@/lib/session';
import { getUserSessions, loadSession } from '@/lib/storage';

// POST /api/session - Create a new chat session
export async function POST(request: NextRequest) {
  try {
    const { personaId, spicyLevel } = await request.json();
    if (!personaId) {
      return NextResponse.json({ error: 'personaId is required' }, { status: 400 });
    }

    const userId = await getOrCreateUserId();
    const session = createChatSession(userId, personaId, spicyLevel ?? 'mild');

    return NextResponse.json({ session });
  } catch (error) {
    console.error('Error creating session:', error);
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
  }
}

// GET /api/session?id=xxx or GET /api/session (list all)
export async function GET(request: NextRequest) {
  try {
    const userId = await getOrCreateUserId();
    const sessionId = request.nextUrl.searchParams.get('id');

    if (sessionId) {
      const session = loadSession(sessionId);
      if (!session || session.userId !== userId) {
        return NextResponse.json({ error: 'Session not found' }, { status: 404 });
      }
      return NextResponse.json({ session });
    }

    const sessions = getUserSessions(userId);
    return NextResponse.json({ sessions });
  } catch (error) {
    console.error('Error loading session:', error);
    return NextResponse.json({ error: 'Failed to load session' }, { status: 500 });
  }
}
