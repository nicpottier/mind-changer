'use client';

import { useState, useEffect } from 'react';

const WELCOME_DISMISSED_KEY = 'mind-changer-welcome-dismissed';

export function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(WELCOME_DISMISSED_KEY);
    if (!dismissed) {
      setIsOpen(true);
    }
  }, []);

  function handleDismiss() {
    localStorage.setItem(WELCOME_DISMISSED_KEY, 'true');
    setIsOpen(false);
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="max-w-lg w-full rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 px-8 py-8 text-white text-center">
          <span className="text-5xl mb-3 block">🧠</span>
          <h2 className="text-2xl font-bold mb-2">Welcome to Mind Changer</h2>
          <p className="text-indigo-200 text-sm">
            Your training ground for better conversations
          </p>
        </div>

        {/* Content */}
        <div className="px-8 py-6 space-y-4">
          <p className="text-sm text-stone-700 leading-relaxed">
            Inspired by <strong>&ldquo;How to Change Minds&rdquo;</strong> by David McRaney and the
            work of <strong>Braver Angels</strong>, this tool helps you practice the art of
            constructive dialogue across differences.
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-lg mt-0.5">🎭</span>
              <div>
                <p className="text-sm font-medium text-stone-800">Practice with realistic personas</p>
                <p className="text-xs text-stone-500">Chat with AI characters who hold different political views</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-0.5">🎯</span>
              <div>
                <p className="text-sm font-medium text-stone-800">Get real-time coaching</p>
                <p className="text-xs text-stone-500">Your coach grades each message and suggests improvements</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg mt-0.5">🌱</span>
              <div>
                <p className="text-sm font-medium text-stone-800">Build persuasion skills</p>
                <p className="text-xs text-stone-500">Learn deep canvassing, motivational interviewing, and more</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Key insight from the book:</strong> People don&apos;t change their minds when you
              tell them they&apos;re wrong. They change when they feel heard, respected, and given space
              to reflect on their own. Your job is to ask genuine questions, not win arguments.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 pb-6">
          <button
            onClick={handleDismiss}
            className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-[0.98]"
          >
            Let&apos;s Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
