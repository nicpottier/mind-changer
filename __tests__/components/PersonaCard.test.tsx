import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PersonaCard } from '@/components/PersonaCard';
import { Persona } from '@/types';

const mockPersona: Persona = {
  id: 'test-persona',
  name: 'Test Person',
  age: 40,
  occupation: 'Test Occupation',
  location: 'Test City, TS',
  avatar: '🧪',
  shortBio: 'A test persona for unit testing.',
  description: 'Full description here.',
  beliefs: ['Belief one', 'Belief two', 'Belief three', 'Belief four'],
  communicationStyle: 'Direct and clear.',
  triggerTopics: ['testing'],
  background: 'Test background.',
  systemPrompt: 'You are a test persona.',
};

describe('PersonaCard', () => {
  it('renders persona name, occupation, and location', () => {
    const onSelect = jest.fn();
    render(<PersonaCard persona={mockPersona} onSelect={onSelect} />);

    expect(screen.getByText('Test Person')).toBeInTheDocument();
    expect(screen.getByText('Test Occupation')).toBeInTheDocument();
    expect(screen.getByText(/Test City/)).toBeInTheDocument();
  });

  it('renders the avatar', () => {
    const onSelect = jest.fn();
    render(<PersonaCard persona={mockPersona} onSelect={onSelect} />);
    expect(screen.getByText('🧪')).toBeInTheDocument();
  });

  it('renders the short bio', () => {
    const onSelect = jest.fn();
    render(<PersonaCard persona={mockPersona} onSelect={onSelect} />);
    expect(screen.getByText('A test persona for unit testing.')).toBeInTheDocument();
  });

  it('renders up to 3 belief tags plus a "+N more" tag', () => {
    const onSelect = jest.fn();
    render(<PersonaCard persona={mockPersona} onSelect={onSelect} />);

    expect(screen.getByText('Belief one')).toBeInTheDocument();
    expect(screen.getByText('Belief two')).toBeInTheDocument();
    expect(screen.getByText('Belief three')).toBeInTheDocument();
    expect(screen.getByText('+1 more')).toBeInTheDocument();
    expect(screen.queryByText('Belief four')).not.toBeInTheDocument();
  });

  it('calls onSelect when card is clicked', () => {
    const onSelect = jest.fn();
    render(<PersonaCard persona={mockPersona} onSelect={onSelect} />);

    fireEvent.click(screen.getByText('Start Conversation'));
    expect(onSelect).toHaveBeenCalledWith(mockPersona);
  });

  it('calls onSelect on keyboard Enter on the card', () => {
    const onSelect = jest.fn();
    const { container } = render(<PersonaCard persona={mockPersona} onSelect={onSelect} />);

    // The outer div has role="button" and tabIndex=0
    const card = container.querySelector('[role="button"][tabindex="0"]');
    expect(card).toBeInTheDocument();
    if (card) {
      fireEvent.keyDown(card, { key: 'Enter' });
      expect(onSelect).toHaveBeenCalledWith(mockPersona);
    }
  });
});
