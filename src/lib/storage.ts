import fs from 'fs';
import path from 'path';
import { ChatSession, UserData } from '@/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const SESSIONS_DIR = path.join(DATA_DIR, 'sessions');
const USERS_DIR = path.join(DATA_DIR, 'users');

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Session storage
export function saveSession(session: ChatSession): void {
  ensureDir(SESSIONS_DIR);
  const filePath = path.join(SESSIONS_DIR, `${session.id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(session, null, 2));
}

export function loadSession(sessionId: string): ChatSession | null {
  const filePath = path.join(SESSIONS_DIR, `${sessionId}.json`);
  if (!fs.existsSync(filePath)) return null;
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data) as ChatSession;
}

export function deleteSession(sessionId: string): boolean {
  const filePath = path.join(SESSIONS_DIR, `${sessionId}.json`);
  if (!fs.existsSync(filePath)) return false;
  fs.unlinkSync(filePath);
  return true;
}

// User storage
export function saveUser(user: UserData): void {
  ensureDir(USERS_DIR);
  const filePath = path.join(USERS_DIR, `${user.id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(user, null, 2));
}

export function loadUser(userId: string): UserData | null {
  const filePath = path.join(USERS_DIR, `${userId}.json`);
  if (!fs.existsSync(filePath)) return null;
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data) as UserData;
}

export function getUserSessions(userId: string): ChatSession[] {
  const user = loadUser(userId);
  if (!user) return [];
  return user.sessions
    .map(sid => loadSession(sid))
    .filter((s): s is ChatSession => s !== null);
}
