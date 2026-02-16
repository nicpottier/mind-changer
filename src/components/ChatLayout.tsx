'use client';

import { useState } from 'react';

interface ChatLayoutProps {
  personaName: string;
  personaAvatar: string;
  children: React.ReactNode;
  coachPanel: React.ReactNode;
}

export function ChatLayout({ personaName, personaAvatar, children, coachPanel }: ChatLayoutProps) {
  const [coachOpen, setCoachOpen] = useState(false);

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Chat header bar */}
      <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{personaAvatar}</span>
          <div>
            <p className="text-sm font-semibold text-stone-900">Chatting with {personaName}</p>
            <p className="text-xs text-stone-500">Practice constructive dialogue</p>
          </div>
        </div>

        {/* Mobile coach toggle */}
        <button
          onClick={() => setCoachOpen(!coachOpen)}
          className="flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50 lg:hidden"
        >
          <span>&#127919;</span>
          <span>Coach</span>
        </button>
      </div>

      {/* Main content area */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Chat area */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>

        {/* Coach panel - desktop sidebar */}
        <div className="hidden w-[380px] shrink-0 border-l border-stone-200 lg:block">
          {coachPanel}
        </div>

        {/* Coach panel - mobile overlay */}
        {coachOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
              onClick={() => setCoachOpen(false)}
            />
            {/* Slide-in panel */}
            <div className="fixed inset-y-0 right-0 z-50 w-[340px] max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 lg:hidden">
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
                {coachPanel}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
