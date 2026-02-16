import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getOrCreateUserId, addMessageToSession } from '@/lib/session';
import { loadSession } from '@/lib/storage';
import { getPersona, getSystemPromptForSpicyLevel } from '@/data/personas';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// POST /api/chat - Send a message and get persona response
export async function POST(request: NextRequest) {
  try {
    const { sessionId, message } = await request.json();

    if (!sessionId || !message) {
      return NextResponse.json(
        { error: 'sessionId and message are required' },
        { status: 400 }
      );
    }

    const userId = await getOrCreateUserId();
    const session = loadSession(sessionId);

    if (!session || session.userId !== userId) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const persona = getPersona(session.personaId);
    if (!persona) {
      return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
    }

    // Save user message
    addMessageToSession(sessionId, 'user', message);

    // Build conversation history for Claude
    const updatedSession = loadSession(sessionId)!;
    const messages: Anthropic.MessageParam[] = updatedSession.messages.map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }));

    // Get persona response
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      system: getSystemPromptForSpicyLevel(persona, session.spicyLevel ?? 'mild'),
      messages,
      temperature: 0.85,
      max_tokens: 600,
    });

    const assistantMessage =
      response.content[0]?.type === 'text'
        ? response.content[0].text
        : 'I need a moment to think about that...';

    // Save assistant message
    const finalSession = addMessageToSession(sessionId, 'assistant', assistantMessage);

    return NextResponse.json({
      message: assistantMessage,
      session: finalSession,
    });
  } catch (error) {
    console.error('Error in chat:', error);
    const message =
      error instanceof Anthropic.APIError
        ? error.message
        : 'Failed to get response';
    const status = error instanceof Anthropic.APIError ? error.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
