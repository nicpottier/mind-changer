import React from 'react';
import { render, screen } from '@testing-library/react';
import { ChatMessage, TypingIndicator } from '@/components/ChatMessage';
import { Message } from '@/types';

const userMessage: Message = {
  id: 'msg-1',
  role: 'user',
  content: 'Hello, how are you?',
  timestamp: '2024-01-01T12:00:00.000Z',
};

const assistantMessage: Message = {
  id: 'msg-2',
  role: 'assistant',
  content: 'I am doing well, thank you for asking.',
  timestamp: '2024-01-01T12:01:00.000Z',
};

describe('ChatMessage', () => {
  it('renders user message content', () => {
    render(<ChatMessage message={userMessage} isUser={true} />);
    expect(screen.getByText('Hello, how are you?')).toBeInTheDocument();
  });

  it('renders assistant message content', () => {
    render(<ChatMessage message={assistantMessage} isUser={false} />);
    expect(screen.getByText('I am doing well, thank you for asking.')).toBeInTheDocument();
  });

  it('user messages are right-aligned', () => {
    const { container } = render(<ChatMessage message={userMessage} isUser={true} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('justify-end');
  });

  it('assistant messages are left-aligned', () => {
    const { container } = render(<ChatMessage message={assistantMessage} isUser={false} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('justify-start');
  });

  it('user messages have indigo background', () => {
    const { container } = render(<ChatMessage message={userMessage} isUser={true} />);
    const bubble = container.querySelector('.bg-indigo-600');
    expect(bubble).toBeInTheDocument();
  });

  it('assistant messages have stone background', () => {
    const { container } = render(<ChatMessage message={assistantMessage} isUser={false} />);
    const bubble = container.querySelector('.bg-stone-100');
    expect(bubble).toBeInTheDocument();
  });
});

describe('TypingIndicator', () => {
  it('renders animated dots', () => {
    const { container } = render(<TypingIndicator />);
    const dots = container.querySelectorAll('.animate-bounce');
    expect(dots.length).toBe(3);
  });
});
