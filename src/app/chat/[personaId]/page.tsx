'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, useCallback } from 'react';
import { ChatSession, CoachFeedback, Message, SpicyLevel, StarterPrompt } from '@/types';
import { createSession, sendMessage, getCoachFeedback, loadSession } from '@/lib/api';
import { personas, getStarterPrompts } from '@/data/personas';
import { ChatMessage, TypingIndicator } from '@/components/ChatMessage';
import { CoachPanel } from '@/components/CoachPanel';
import { StarterPrompts } from '@/components/StarterPrompts';
import { Header } from '@/components/Header';

export default function ChatPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const personaId = params.personaId as string;
  const existingSessionId = searchParams.get('session');

  const persona = personas.find((p) => p.id === personaId);
  const prompts = getStarterPrompts(personaId);

  const [session, setSession] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [feedbackHistory, setFeedbackHistory] = useState<CoachFeedback[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isCoaching, setIsCoaching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [coachOpen, setCoachOpen] = useState(false);
  const [spicyLevel, setSpicyLevel] = useState<SpicyLevel>('mild');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  // Load existing session (new sessions are created on first message)
  useEffect(() => {
    async function init() {
      try {
        if (existingSessionId) {
          const loaded = await loadSession(existingSessionId);
          setSession(loaded);
          setMessages(loaded.messages);
          setFeedbackHistory(loaded.coachFeedback);
          setSpicyLevel(loaded.spicyLevel ?? 'mild');
        }
      } catch {
        setError('Failed to load session. Please try again.');
      }
    }
    init();
  }, [personaId, existingSessionId]);

  const handleSend = useCallback(
    async (text: string) => {
      if (!text.trim() || isSending) return;

      const userText = text.trim();
      setInput('');
      setError(null);
      setIsSending(true);

      // Optimistically add user message
      const optimisticMsg: Message = {
        id: `temp-${Date.now()}`,
        role: 'user',
        content: userText,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, optimisticMsg]);

      try {
        // Create session on first message if needed
        let currentSession = session;
        if (!currentSession) {
          currentSession = await createSession(personaId, spicyLevel);
          setSession(currentSession);
        }

        const chatRes = await sendMessage(currentSession.id, userText);
        setSession(chatRes.session);
        setMessages(chatRes.session.messages);

        // Get coach feedback
        setIsCoaching(true);
        try {
          const fb = await getCoachFeedback(currentSession.id);
          setFeedbackHistory((prev) => [...prev, fb]);
        } catch {
          // Coach feedback is non-critical
        }
        setIsCoaching(false);
      } catch {
        setError('Failed to send message. Please try again.');
        setMessages((prev) => prev.filter((m) => m.id !== optimisticMsg.id));
      } finally {
        setIsSending(false);
        inputRef.current?.focus();
      }
    },
    [session, isSending, personaId, spicyLevel]
  );

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  }

  function handleStarterClick(prompt: StarterPrompt) {
    handleSend(prompt.prompt);
  }

  const latestFeedback = feedbackHistory.length > 0
    ? feedbackHistory[feedbackHistory.length - 1]
    : null;

  if (!persona) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-stone-600">Persona not found.</p>
          <a href="/" className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800">
            &larr; Go back home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-stone-50">
      {/* Header */}
      <Header showBack backHref="/" />

      {/* Sub-header with persona info */}
      <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{persona.avatar}</span>
          <div>
            <p className="text-sm font-semibold text-stone-900">
              Chatting with {persona.name}
            </p>
            <p className="text-xs text-stone-500">
              {persona.occupation} · {persona.location}
            </p>
          </div>
        </div>

        {/* Mobile coach toggle */}
        <button
          onClick={() => setCoachOpen(!coachOpen)}
          className="flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50 lg:hidden"
        >
          <span>🎯</span>
          <span>Coach</span>
          {latestFeedback && (
            <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded text-xs font-bold bg-indigo-100 text-indigo-700">
              {latestFeedback.grade}
            </span>
          )}
        </button>
      </div>

      {/* Main content */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Chat area */}
        <div className="flex flex-1 flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="mx-auto max-w-2xl">
              {/* Empty state: starter prompts */}
              {messages.length === 0 && !isSending && (
                <div className="flex flex-col items-center justify-center py-12">
                  <span className="text-5xl mb-4">{persona.avatar}</span>
                  <h2 className="text-xl font-semibold text-stone-800 mb-2">
                    Start a conversation with {persona.name}
                  </h2>
                  <p className="text-sm text-stone-500 max-w-md text-center mb-6">
                    {persona.shortBio}. Choose a topic below or write your own opening message.
                  </p>

                  {/* Spicy level picker */}
                  <div className="mb-8 flex flex-col items-center gap-2">
                    <p className="text-xs font-medium text-stone-500">Conversation difficulty</p>
                    <div className="inline-flex rounded-lg border border-stone-200 bg-white p-1">
                      {([
                        { value: 'mild' as const, label: 'Mild', desc: 'Polite & open' },
                        { value: 'medium' as const, label: 'Medium', desc: 'Guarded & skeptical' },
                        { value: 'spicy' as const, label: 'Spicy', desc: 'Defensive & sharp' },
                      ]).map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setSpicyLevel(opt.value)}
                          className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                            spicyLevel === opt.value
                              ? 'bg-stone-800 text-white shadow-sm'
                              : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-stone-400">
                      {spicyLevel === 'mild' && 'They\'re open to a friendly conversation'}
                      {spicyLevel === 'medium' && 'They\'re a bit skeptical — you\'ll need to earn their trust'}
                      {spicyLevel === 'spicy' && 'They\'re fed up and defensive — real listening is required'}
                    </p>
                  </div>

                  <StarterPrompts
                    prompts={prompts}
                    onSelect={handleStarterClick}
                  />
                </div>
              )}

              {/* Chat messages */}
              <div className="space-y-1">
                {messages.map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    message={msg}
                    isUser={msg.role === 'user'}
                  />
                ))}
              </div>

              {/* Typing indicator */}
              {isSending && <TypingIndicator />}

              {/* Error message */}
              {error && (
                <div className="my-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                  <button
                    onClick={() => setError(null)}
                    className="ml-2 font-medium underline hover:no-underline"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input area */}
          <div className="flex-shrink-0 border-t border-stone-200 bg-white px-4 py-3 sm:px-6">
            <div className="mx-auto flex max-w-2xl items-end gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Message ${persona.name}...`}
                rows={1}
                disabled={isSending}
                className="flex-1 resize-none rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm text-stone-900 placeholder-stone-400 transition-all focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:opacity-50"
              />
              <button
                onClick={() => handleSend(input)}
                disabled={isSending || !input.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-center text-xs text-stone-400">
              Press Enter to send · Shift+Enter for new line
            </p>
          </div>
        </div>

        {/* Coach panel - desktop sidebar */}
        <div className="hidden w-[380px] shrink-0 border-l border-stone-200 lg:block">
          <CoachPanel feedbackHistory={feedbackHistory} messages={messages} isLoading={isCoaching} />
        </div>

        {/* Coach panel - mobile overlay */}
        {coachOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
              onClick={() => setCoachOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 z-50 w-[340px] max-w-[85vw] bg-white shadow-2xl lg:hidden">
              <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3">
                <span className="text-sm font-semibold text-stone-800">Conversation Coach</span>
                <button
                  onClick={() => setCoachOpen(false)}
                  className="rounded-lg p-1.5 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
                >
                  <span className="text-lg">&times;</span>
                </button>
              </div>
              <div className="h-full overflow-y-auto pb-20">
                <CoachPanel feedbackHistory={feedbackHistory} messages={messages} isLoading={isCoaching} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
