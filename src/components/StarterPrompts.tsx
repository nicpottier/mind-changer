'use client';

import { StarterPrompt } from '@/types';

interface StarterPromptsProps {
  prompts: StarterPrompt[];
  onSelect: (prompt: StarterPrompt) => void;
}

export function StarterPrompts({ prompts, onSelect }: StarterPromptsProps) {
  if (prompts.length === 0) return null;

  return (
    <div className="py-4">
      <p className="mb-3 text-center text-sm font-medium text-stone-500">
        Not sure where to start? Try one of these:
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {prompts.map((prompt) => (
          <button
            key={prompt.id}
            onClick={() => onSelect(prompt)}
            className="group flex flex-col items-start rounded-xl border border-stone-200 bg-white p-4 text-left shadow-sm transition-all duration-200 hover:border-indigo-300 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span className="mb-2 inline-block rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {prompt.topic}
            </span>
            <p className="mb-2 text-sm font-medium leading-snug text-stone-800 group-hover:text-indigo-900">
              &ldquo;{prompt.prompt}&rdquo;
            </p>
            <p className="text-xs text-stone-500">{prompt.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
