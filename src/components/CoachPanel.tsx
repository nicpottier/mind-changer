'use client';

import { CoachFeedback, Message } from '@/types';

const gradeColors: Record<string, string> = {
  A: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  B: 'bg-blue-100 text-blue-800 border-blue-300',
  C: 'bg-amber-100 text-amber-800 border-amber-300',
  D: 'bg-orange-100 text-orange-800 border-orange-300',
  F: 'bg-red-100 text-red-800 border-red-300',
};

interface CoachPanelProps {
  feedbackHistory: CoachFeedback[];
  messages: Message[];
  isLoading: boolean;
}

function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-14 w-14 rounded-xl bg-stone-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded bg-stone-200" />
          <div className="h-3 w-1/2 rounded bg-stone-200" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-stone-200" />
        <div className="h-3 w-5/6 rounded bg-stone-200" />
        <div className="h-3 w-4/6 rounded bg-stone-200" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-2/3 rounded bg-stone-200" />
        <div className="h-3 w-3/4 rounded bg-stone-200" />
      </div>
    </div>
  );
}

function FeedbackCard({ feedback, userMessage, isLatest }: { feedback: CoachFeedback; userMessage?: string; isLatest: boolean }) {
  return (
    <div className={`space-y-4 rounded-xl border p-4 ${isLatest ? 'border-indigo-200 bg-indigo-50/30' : 'border-stone-150 bg-white'}`}>
      {/* User message context */}
      {userMessage && (
        <div className="rounded-lg bg-stone-100 px-3 py-2">
          <p className="text-xs font-medium text-stone-500 mb-1">Your message</p>
          <p className="text-sm text-stone-700 line-clamp-3">{userMessage}</p>
        </div>
      )}

      {/* Grade */}
      <div className="flex items-center gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 text-xl font-bold ${gradeColors[feedback.grade]}`}
        >
          {feedback.grade}
        </div>
        <div className="flex-1">
          <p className="text-sm leading-relaxed text-stone-700">{feedback.summary}</p>
        </div>
      </div>

      {/* Strengths */}
      {feedback.strengths.length > 0 && (
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            What you did well
          </h3>
          <ul className="space-y-1.5">
            {feedback.strengths.map((strength, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                <span className="mt-0.5 text-emerald-500">&#10003;</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Improvements */}
      {feedback.improvements.length > 0 && (
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
            Room to grow
          </h3>
          <ul className="space-y-1.5">
            {feedback.improvements.map((improvement, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                <span className="mt-0.5 text-amber-500">&#10132;</span>
                <span>{improvement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pro Tip */}
      {feedback.tip && (
        <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-4 py-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm">&#128161;</span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Pro Tip
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-indigo-900">{feedback.tip}</p>
        </div>
      )}

      {/* Principles */}
      {feedback.principles.length > 0 && (
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
            Principles demonstrated
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {feedback.principles.map((principle, i) => (
              <span
                key={i}
                className="inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
              >
                {principle}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function CoachPanel({ feedbackHistory, messages, isLoading }: CoachPanelProps) {
  // Build a map from messageId to user message content
  const messageMap = new Map(messages.map((m) => [m.id, m.content]));

  // Show feedback in reverse chronological order (latest first)
  const reversedFeedback = [...feedbackHistory].reverse();

  return (
    <div className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-stone-100 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">&#127919;</span>
          <h2 className="text-base font-semibold text-stone-800">Conversation Coach</h2>
        </div>
        <p className="mt-1 text-xs text-stone-500">
          Real-time feedback on your persuasion skills
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {isLoading && feedbackHistory.length === 0 ? (
          <LoadingSkeleton />
        ) : reversedFeedback.length > 0 ? (
          <div className="space-y-4">
            {isLoading && (
              <div className="rounded-xl border border-stone-150 p-4">
                <LoadingSkeleton />
              </div>
            )}
            {reversedFeedback.map((fb, i) => (
              <FeedbackCard
                key={fb.messageId}
                feedback={fb}
                userMessage={messageMap.get(fb.messageId)}
                isLatest={i === 0}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <span className="mb-3 text-4xl">&#128172;</span>
            <p className="text-sm font-medium text-stone-600">Send a message to get started</p>
            <p className="mt-1 text-xs text-stone-400">
              Your coach will provide feedback after each message
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
