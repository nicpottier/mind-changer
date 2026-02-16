/**
 * Tests for the client-side API helper functions.
 * These test the request construction and response handling.
 */

import { createSession, sendMessage, getCoachFeedback, loadSession, listSessions } from '@/lib/api';

// Mock fetch globally
const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => {
  mockFetch.mockReset();
});

describe('API Helpers', () => {
  describe('createSession', () => {
    it('sends POST to /api/session with personaId', async () => {
      const mockSession = { id: 's1', personaId: 'test', userId: 'u1', messages: [], coachFeedback: [], createdAt: '', updatedAt: '' };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ session: mockSession }),
      });

      const result = await createSession('test');
      expect(mockFetch).toHaveBeenCalledWith('/api/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personaId: 'test', spicyLevel: 'mild' }),
      });
      expect(result).toEqual(mockSession);
    });

    it('throws on error response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: () => Promise.resolve({ error: 'personaId is required' }),
      });

      await expect(createSession('')).rejects.toThrow('personaId is required');
    });
  });

  describe('sendMessage', () => {
    it('sends POST to /api/chat with sessionId and message', async () => {
      const mockResponse = { message: 'Hello!', session: { id: 's1', messages: [] } };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await sendMessage('s1', 'Hi there');
      expect(mockFetch).toHaveBeenCalledWith('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: 's1', message: 'Hi there' }),
      });
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getCoachFeedback', () => {
    it('sends POST to /api/coach with sessionId', async () => {
      const mockFeedback = { messageId: 'm1', grade: 'B', summary: 'Good', strengths: [], improvements: [], tip: '', principles: [] };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ feedback: mockFeedback }),
      });

      const result = await getCoachFeedback('s1');
      expect(mockFetch).toHaveBeenCalledWith('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: 's1' }),
      });
      expect(result).toEqual(mockFeedback);
    });
  });

  describe('loadSession', () => {
    it('sends GET to /api/session with id query param', async () => {
      const mockSession = { id: 's1', messages: [] };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ session: mockSession }),
      });

      const result = await loadSession('s1');
      expect(mockFetch).toHaveBeenCalledWith('/api/session?id=s1', {
        headers: { 'Content-Type': 'application/json' },
      });
      expect(result).toEqual(mockSession);
    });
  });

  describe('listSessions', () => {
    it('sends GET to /api/session', async () => {
      const mockSessions = [{ id: 's1' }, { id: 's2' }];
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ sessions: mockSessions }),
      });

      const result = await listSessions();
      expect(mockFetch).toHaveBeenCalledWith('/api/session', {
        headers: { 'Content-Type': 'application/json' },
      });
      expect(result).toEqual(mockSessions);
    });
  });
});
