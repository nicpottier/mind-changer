import { v4 as uuidv4 } from 'uuid';
import { cookies } from 'next/headers';
import { ChatSession, SpicyLevel, UserData } from '@/types';
import { saveSession, loadSession, saveUser, loadUser } from './storage';

const USER_COOKIE = 'mind-changer-user-id';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export async function getOrCreateUserId(): Promise<string> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(USER_COOKIE);

  if (existing?.value) {
    const user = loadUser(existing.value);
    if (user) {
      user.lastVisit = new Date().toISOString();
      saveUser(user);
      return existing.value;
    }
  }

  const userId = uuidv4();
  const newUser: UserData = {
    id: userId,
    sessions: [],
    createdAt: new Date().toISOString(),
    lastVisit: new Date().toISOString(),
  };
  saveUser(newUser);

  cookieStore.set(USER_COOKIE, userId, {
    maxAge: COOKIE_MAX_AGE,
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  });

  return userId;
}

export function createChatSession(userId: string, personaId: string, spicyLevel: SpicyLevel = 'mild'): ChatSession {
  const session: ChatSession = {
    id: uuidv4(),
    personaId,
    userId,
    spicyLevel,
    messages: [],
    coachFeedback: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveSession(session);

  const user = loadUser(userId);
  if (user) {
    user.sessions.push(session.id);
    saveUser(user);
  }

  return session;
}

export function addMessageToSession(
  sessionId: string,
  role: 'user' | 'assistant',
  content: string
): ChatSession | null {
  const session = loadSession(sessionId);
  if (!session) return null;

  session.messages.push({
    id: uuidv4(),
    role,
    content,
    timestamp: new Date().toISOString(),
  });
  session.updatedAt = new Date().toISOString();
  saveSession(session);
  return session;
}
