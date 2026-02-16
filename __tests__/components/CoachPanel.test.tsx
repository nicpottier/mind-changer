import React from 'react';
import { render, screen } from '@testing-library/react';
import { CoachPanel } from '@/components/CoachPanel';
import { CoachFeedback } from '@/types';

const mockFeedback: CoachFeedback = {
  messageId: 'msg-1',
  grade: 'B',
  summary: 'Good job showing empathy!',
  strengths: ['Asked an open-ended question', 'Acknowledged their perspective'],
  improvements: ['Could share a personal story'],
  tip: 'Try asking "How did you come to feel that way?"',
  principles: ['Genuine Curiosity', 'Active Listening'],
};

describe('CoachPanel', () => {
  it('shows loading skeleton when isLoading is true', () => {
    render(<CoachPanel feedback={null} isLoading={true} />);
    // The loading skeleton uses animate-pulse
    const container = document.querySelector('.animate-pulse');
    expect(container).toBeInTheDocument();
  });

  it('shows empty state when no feedback and not loading', () => {
    render(<CoachPanel feedback={null} isLoading={false} />);
    expect(screen.getByText('Send a message to get started')).toBeInTheDocument();
  });

  it('displays the grade prominently', () => {
    render(<CoachPanel feedback={mockFeedback} isLoading={false} />);
    expect(screen.getByText('B')).toBeInTheDocument();
  });

  it('displays the summary', () => {
    render(<CoachPanel feedback={mockFeedback} isLoading={false} />);
    expect(screen.getByText('Good job showing empathy!')).toBeInTheDocument();
  });

  it('displays strengths', () => {
    render(<CoachPanel feedback={mockFeedback} isLoading={false} />);
    expect(screen.getByText('Asked an open-ended question')).toBeInTheDocument();
    expect(screen.getByText('Acknowledged their perspective')).toBeInTheDocument();
  });

  it('displays improvements', () => {
    render(<CoachPanel feedback={mockFeedback} isLoading={false} />);
    expect(screen.getByText('Could share a personal story')).toBeInTheDocument();
  });

  it('displays the tip', () => {
    render(<CoachPanel feedback={mockFeedback} isLoading={false} />);
    expect(screen.getByText(/How did you come to feel that way/)).toBeInTheDocument();
  });

  it('displays principle badges', () => {
    render(<CoachPanel feedback={mockFeedback} isLoading={false} />);
    expect(screen.getByText('Genuine Curiosity')).toBeInTheDocument();
    expect(screen.getByText('Active Listening')).toBeInTheDocument();
  });
});
