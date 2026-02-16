'use client';

import { Message } from '@/types';

interface ChatMessageProps {
  message: Message;
  isUser: boolean;
}

export function ChatMessage({ message, isUser }: ChatMessageProps) {
  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[75%] ${isUser ? 'order-1' : 'order-1'}`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isUser
              ? 'bg-indigo-600 text-white rounded-br-md'
              : 'bg-stone-100 text-stone-900 rounded-bl-md'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
        <p
          className={`mt-1 text-xs text-stone-400 ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {formattedTime}
        </p>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div className="rounded-2xl rounded-bl-md bg-stone-100 px-5 py-4 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-stone-400 animate-bounce [animation-delay:0ms]" />
          <span className="h-2 w-2 rounded-full bg-stone-400 animate-bounce [animation-delay:150ms]" />
          <span className="h-2 w-2 rounded-full bg-stone-400 animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}
