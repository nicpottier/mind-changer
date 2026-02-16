import { ChatSession, CoachFeedback, SpicyLevel } from '@/types';

const BASE = '';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export async function createSession(personaId: string, spicyLevel: SpicyLevel = 'mild'): Promise<ChatSession> {
  const data = await request<{ session: ChatSession }>('/api/session', {
    method: 'POST',
    body: JSON.stringify({ personaId, spicyLevel }),
  });
  return data.session;
}

export async function sendMessage(
  sessionId: string,
  message: string
): Promise<{ message: string; session: ChatSession }> {
  return request('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ sessionId, message }),
  });
}

export async function getCoachFeedback(sessionId: string): Promise<CoachFeedback> {
  const data = await request<{ feedback: CoachFeedback }>('/api/coach', {
    method: 'POST',
    body: JSON.stringify({ sessionId }),
  });
  return data.feedback;
}

export async function loadSession(sessionId: string): Promise<ChatSession> {
  const data = await request<{ session: ChatSession }>(`/api/session?id=${sessionId}`);
  return data.session;
}

export async function listSessions(): Promise<ChatSession[]> {
  const data = await request<{ sessions: ChatSession[] }>('/api/session');
  return data.sessions;
}
