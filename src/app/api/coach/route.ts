import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getOrCreateUserId } from '@/lib/session';
import { loadSession, saveSession } from '@/lib/storage';
import { getPersona } from '@/data/personas';
import { coachSystemPrompt } from '@/data/coaching';
import { CoachFeedback } from '@/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// POST /api/coach - Get coaching feedback for the latest user message
export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json();

    if (!sessionId) {
      return NextResponse.json({ error: 'sessionId is required' }, { status: 400 });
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

    // Find the last user message
    const lastUserMessage = [...session.messages].reverse().find(m => m.role === 'user');
    if (!lastUserMessage) {
      return NextResponse.json({ error: 'No user message to evaluate' }, { status: 400 });
    }

    // Check if we already have feedback for this message
    const existingFeedback = session.coachFeedback.find(
      f => f.messageId === lastUserMessage.id
    );
    if (existingFeedback) {
      return NextResponse.json({ feedback: existingFeedback });
    }

    // Build context for the coach
    const conversationContext = session.messages
      .map(m => `${m.role === 'user' ? 'User' : persona.name}: ${m.content}`)
      .join('\n\n');

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      system: coachSystemPrompt,
      messages: [
        {
          role: 'user',
          content: `The user is practicing dialogue with ${persona.name}, who is: ${persona.shortBio}

Here is the conversation so far:

${conversationContext}

Please evaluate the user's latest message: "${lastUserMessage.content}"

Remember to respond with valid JSON only.`,
        },
      ],
      temperature: 0.3,
      max_tokens: 400,
    });

    let responseText =
      response.content[0]?.type === 'text' ? response.content[0].text : '{}';

    // Strip markdown code fences the model may wrap around JSON
    responseText = responseText.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();

    let feedbackData;

    try {
      feedbackData = JSON.parse(responseText);
    } catch {
      feedbackData = {
        grade: 'C',
        summary: 'Unable to fully evaluate this response.',
        strengths: ['You engaged in the conversation'],
        improvements: ['Try asking more open-ended questions'],
        tip: 'Focus on understanding their perspective before sharing yours.',
        principles: [],
      };
    }

    const feedback: CoachFeedback = {
      messageId: lastUserMessage.id,
      grade: feedbackData.grade || 'C',
      summary: feedbackData.summary || '',
      strengths: feedbackData.strengths || [],
      improvements: feedbackData.improvements || [],
      tip: feedbackData.tip || '',
      principles: feedbackData.principles || [],
    };

    // Save feedback to session
    session.coachFeedback.push(feedback);
    saveSession(session);

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('Error in coaching:', error);
    const message =
      error instanceof Anthropic.APIError
        ? error.message
        : 'Failed to get coaching feedback';
    const status = error instanceof Anthropic.APIError ? error.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
