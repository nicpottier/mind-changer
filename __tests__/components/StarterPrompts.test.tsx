import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { StarterPrompts } from '@/components/StarterPrompts';
import { StarterPrompt } from '@/types';

const mockPrompts: StarterPrompt[] = [
  {
    id: 'p1',
    personaId: 'test',
    topic: 'Climate Change',
    prompt: 'What do you think about climate change?',
    description: 'Discuss environmental policy',
  },
  {
    id: 'p2',
    personaId: 'test',
    topic: 'Education',
    prompt: 'Should education be publicly funded?',
    description: 'Talk about education funding',
  },
];

describe('StarterPrompts', () => {
  it('renders all prompts', () => {
    const onSelect = jest.fn();
    render(<StarterPrompts prompts={mockPrompts} onSelect={onSelect} />);

    expect(screen.getByText('Climate Change')).toBeInTheDocument();
    expect(screen.getByText('Education')).toBeInTheDocument();
  });

  it('displays prompt text in quotes', () => {
    const onSelect = jest.fn();
    render(<StarterPrompts prompts={mockPrompts} onSelect={onSelect} />);

    expect(screen.getByText(/What do you think about climate change/)).toBeInTheDocument();
  });

  it('calls onSelect when a prompt is clicked', () => {
    const onSelect = jest.fn();
    render(<StarterPrompts prompts={mockPrompts} onSelect={onSelect} />);

    fireEvent.click(screen.getByText('Climate Change'));
    expect(onSelect).toHaveBeenCalledWith(mockPrompts[0]);
  });

  it('renders nothing when prompts array is empty', () => {
    const onSelect = jest.fn();
    const { container } = render(<StarterPrompts prompts={[]} onSelect={onSelect} />);
    expect(container.firstChild).toBeNull();
  });
});
