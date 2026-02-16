'use client';

import { Persona } from '@/types';

const personaColors: Record<string, { bg: string; border: string; tag: string; button: string; buttonHover: string }> = {
  'rural-conservative': {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    tag: 'bg-amber-100 text-amber-800',
    button: 'bg-amber-700',
    buttonHover: 'hover:bg-amber-800',
  },
  'progressive-urban': {
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    tag: 'bg-teal-100 text-teal-800',
    button: 'bg-teal-700',
    buttonHover: 'hover:bg-teal-800',
  },
  'libertarian-tech': {
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    tag: 'bg-indigo-100 text-indigo-800',
    button: 'bg-indigo-700',
    buttonHover: 'hover:bg-indigo-800',
  },
  'evangelical-moderate': {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    tag: 'bg-rose-100 text-rose-800',
    button: 'bg-rose-700',
    buttonHover: 'hover:bg-rose-800',
  },
};

const defaultColors = {
  bg: 'bg-stone-50',
  border: 'border-stone-200',
  tag: 'bg-stone-100 text-stone-800',
  button: 'bg-stone-700',
  buttonHover: 'hover:bg-stone-800',
};

interface PersonaCardProps {
  persona: Persona;
  onSelect: (persona: Persona) => void;
}

export function PersonaCard({ persona, onSelect }: PersonaCardProps) {
  const colors = personaColors[persona.id] ?? defaultColors;
  const displayBeliefs = persona.beliefs.slice(0, 3);

  return (
    <div
      className={`group relative flex flex-col rounded-2xl border ${colors.border} ${colors.bg} p-6 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer`}
      onClick={() => onSelect(persona)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(persona);
        }
      }}
    >
      {/* Avatar */}
      <div className="mb-4 flex items-center gap-4">
        <span className="text-5xl" role="img" aria-label={`${persona.name} avatar`}>
          {persona.avatar}
        </span>
        <div>
          <h3 className="text-xl font-semibold text-stone-900">{persona.name}</h3>
          <p className="text-sm text-stone-600">{persona.occupation}</p>
          <p className="text-sm text-stone-500">{persona.location} &middot; Age {persona.age}</p>
        </div>
      </div>

      {/* Bio */}
      <p className="mb-4 text-sm leading-relaxed text-stone-700">
        {persona.shortBio}
      </p>

      {/* Belief tags */}
      <div className="mb-6 flex flex-wrap gap-2">
        {displayBeliefs.map((belief, i) => (
          <span
            key={i}
            className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${colors.tag}`}
          >
            {belief}
          </span>
        ))}
        {persona.beliefs.length > 3 && (
          <span className="inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-500">
            +{persona.beliefs.length - 3} more
          </span>
        )}
      </div>

      {/* Button */}
      <div className="mt-auto">
        <button
          className={`w-full rounded-xl ${colors.button} ${colors.buttonHover} px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 active:scale-[0.98]`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(persona);
          }}
        >
          Start Conversation
        </button>
      </div>
    </div>
  );
}
