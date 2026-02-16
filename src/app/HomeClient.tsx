'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Persona, ChatSession } from '@/types';
import { PersonaCard } from '@/components/PersonaCard';
import { Header } from '@/components/Header';
import { WelcomeModal } from '@/components/WelcomeModal';
import { listSessions } from '@/lib/api';

interface HomeClientProps {
  personas: Persona[];
}

export function HomeClient({ personas }: HomeClientProps) {
  const router = useRouter();
  const [recentSessions, setRecentSessions] = useState<ChatSession[]>([]);

  useEffect(() => {
    listSessions()
      .then((sessions) => {
        const sorted = sessions
          .filter((s) => s.messages.length > 0)
          .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
          .slice(0, 4);
        setRecentSessions(sorted);
      })
      .catch(() => {
        // Silently fail — user may not have any sessions yet
      });
  }, []);

  function handleSelectPersona(persona: Persona) {
    router.push(`/chat/${persona.id}`);
  }

  function getPersonaName(personaId: string): string {
    return personas.find((p) => p.id === personaId)?.name ?? 'Unknown';
  }

  function getPersonaAvatar(personaId: string): string {
    return personas.find((p) => p.id === personaId)?.avatar ?? '';
  }

  return (
    <div className="min-h-screen">
      <WelcomeModal />
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8 text-center">
        <h2 className="mb-4 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
          Change minds by opening yours
        </h2>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-stone-600">
          Practice having real conversations with people who think differently.
          Get coached on the art of changing minds through empathy, curiosity,
          and genuine dialogue.
        </p>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-4xl px-6 pb-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white border border-stone-200 p-5 text-center shadow-sm">
            <span className="text-2xl mb-2 block">💬</span>
            <h4 className="text-sm font-semibold text-stone-800 mb-1">1. Pick a persona</h4>
            <p className="text-xs text-stone-500">Choose someone with different views to practice with</p>
          </div>
          <div className="rounded-xl bg-white border border-stone-200 p-5 text-center shadow-sm">
            <span className="text-2xl mb-2 block">🗣️</span>
            <h4 className="text-sm font-semibold text-stone-800 mb-1">2. Have a real conversation</h4>
            <p className="text-xs text-stone-500">Engage authentically on topics you care about</p>
          </div>
          <div className="rounded-xl bg-white border border-stone-200 p-5 text-center shadow-sm">
            <span className="text-2xl mb-2 block">🎯</span>
            <h4 className="text-sm font-semibold text-stone-800 mb-1">3. Get coached</h4>
            <p className="text-xs text-stone-500">Receive feedback based on proven persuasion techniques</p>
          </div>
        </div>
      </section>

      {/* Persona grid */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h3 className="mb-6 text-lg font-semibold text-stone-800">
          Choose someone to talk with
        </h3>
        <div className="grid gap-6 sm:grid-cols-2">
          {personas.map((persona) => (
            <PersonaCard
              key={persona.id}
              persona={persona}
              onSelect={handleSelectPersona}
            />
          ))}
        </div>
      </section>

      {/* Recent conversations */}
      {recentSessions.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <h3 className="mb-6 text-lg font-semibold text-stone-800">
            Continue a conversation
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {recentSessions.map((session) => (
              <button
                key={session.id}
                onClick={() => router.push(`/chat/${session.personaId}?session=${session.id}`)}
                className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4 text-left shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <span className="text-3xl">
                  {getPersonaAvatar(session.personaId)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-stone-900">
                    {getPersonaName(session.personaId)}
                  </p>
                  <p className="truncate text-sm text-stone-500">
                    {session.messages[session.messages.length - 1]?.content ?? 'No messages yet'}
                  </p>
                  <p className="mt-1 text-xs text-stone-400">
                    {session.messages.length} message{session.messages.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm text-stone-500">
            Inspired by <span className="font-medium text-stone-700">&ldquo;How to Change Minds&rdquo;</span> by David McRaney
            and <span className="font-medium text-stone-700">Braver Angels</span> principles
          </p>
          <p className="mt-2 text-xs text-stone-400">
            This is a practice tool. The personas are AI-generated characters for training purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}
