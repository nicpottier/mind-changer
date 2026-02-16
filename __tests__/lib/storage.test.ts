import fs from 'fs';
import path from 'path';
import { saveSession, loadSession, deleteSession, saveUser, loadUser, getUserSessions } from '@/lib/storage';
import { ChatSession, UserData } from '@/types';

// Use a temp directory for tests
const TEST_DATA_DIR = path.join(process.cwd(), 'data');
const TEST_SESSIONS_DIR = path.join(TEST_DATA_DIR, 'sessions');
const TEST_USERS_DIR = path.join(TEST_DATA_DIR, 'users');

describe('Storage - Sessions', () => {
  const testSession: ChatSession = {
    id: 'test-session-1',
    personaId: 'rural-conservative',
    userId: 'test-user-1',
    spicyLevel: 'mild',
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        content: 'Hello there',
        timestamp: '2024-01-01T00:00:00.000Z',
      },
    ],
    coachFeedback: [],
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  };

  afterEach(() => {
    // Clean up test files
    const filePath = path.join(TEST_SESSIONS_DIR, `${testSession.id}.json`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  });

  it('should save and load a session', () => {
    saveSession(testSession);
    const loaded = loadSession(testSession.id);
    expect(loaded).toEqual(testSession);
  });

  it('should return null for non-existent session', () => {
    const loaded = loadSession('non-existent-id');
    expect(loaded).toBeNull();
  });

  it('should delete a session', () => {
    saveSession(testSession);
    expect(loadSession(testSession.id)).not.toBeNull();

    const deleted = deleteSession(testSession.id);
    expect(deleted).toBe(true);
    expect(loadSession(testSession.id)).toBeNull();
  });

  it('should return false when deleting non-existent session', () => {
    const deleted = deleteSession('non-existent-id');
    expect(deleted).toBe(false);
  });

  it('should update session on re-save', () => {
    saveSession(testSession);

    const updated = {
      ...testSession,
      messages: [
        ...testSession.messages,
        {
          id: 'msg-2',
          role: 'assistant' as const,
          content: 'Hi there!',
          timestamp: '2024-01-01T00:01:00.000Z',
        },
      ],
      updatedAt: '2024-01-01T00:01:00.000Z',
    };

    saveSession(updated);
    const loaded = loadSession(testSession.id);
    expect(loaded?.messages).toHaveLength(2);
    expect(loaded?.messages[1].content).toBe('Hi there!');
  });
});

describe('Storage - Users', () => {
  const testUser: UserData = {
    id: 'test-user-storage',
    sessions: ['session-1', 'session-2'],
    createdAt: '2024-01-01T00:00:00.000Z',
    lastVisit: '2024-01-01T00:00:00.000Z',
  };

  afterEach(() => {
    const filePath = path.join(TEST_USERS_DIR, `${testUser.id}.json`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  });

  it('should save and load a user', () => {
    saveUser(testUser);
    const loaded = loadUser(testUser.id);
    expect(loaded).toEqual(testUser);
  });

  it('should return null for non-existent user', () => {
    const loaded = loadUser('non-existent-user');
    expect(loaded).toBeNull();
  });
});

describe('Storage - getUserSessions', () => {
  const userId = 'test-user-get-sessions';
  const session1: ChatSession = {
    id: 'get-sessions-test-1',
    personaId: 'rural-conservative',
    userId,
    spicyLevel: 'mild',
    messages: [],
    coachFeedback: [],
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  };
  const session2: ChatSession = {
    id: 'get-sessions-test-2',
    personaId: 'progressive-urban',
    userId,
    spicyLevel: 'mild',
    messages: [],
    coachFeedback: [],
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  };
  const testUser: UserData = {
    id: userId,
    sessions: [session1.id, session2.id],
    createdAt: '2024-01-01T00:00:00.000Z',
    lastVisit: '2024-01-01T00:00:00.000Z',
  };

  beforeEach(() => {
    saveUser(testUser);
    saveSession(session1);
    saveSession(session2);
  });

  afterEach(() => {
    const files = [
      path.join(TEST_USERS_DIR, `${userId}.json`),
      path.join(TEST_SESSIONS_DIR, `${session1.id}.json`),
      path.join(TEST_SESSIONS_DIR, `${session2.id}.json`),
    ];
    files.forEach(f => {
      if (fs.existsSync(f)) fs.unlinkSync(f);
    });
  });

  it('should return all sessions for a user', () => {
    const sessions = getUserSessions(userId);
    expect(sessions).toHaveLength(2);
    expect(sessions.map(s => s.id)).toContain(session1.id);
    expect(sessions.map(s => s.id)).toContain(session2.id);
  });

  it('should return empty array for non-existent user', () => {
    const sessions = getUserSessions('non-existent-user');
    expect(sessions).toEqual([]);
  });
});
