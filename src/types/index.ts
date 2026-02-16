export interface Persona {
  id: string;
  name: string;
  age: number;
  occupation: string;
  location: string;
  avatar: string;
  shortBio: string;
  description: string;
  beliefs: string[];
  communicationStyle: string;
  triggerTopics: string[];
  background: string;
  systemPrompt: string;
}

export interface StarterPrompt {
  id: string;
  personaId: string;
  topic: string;
  prompt: string;
  description: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface CoachFeedback {
  messageId: string;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  summary: string;
  strengths: string[];
  improvements: string[];
  tip: string;
  principles: string[];
}

export type SpicyLevel = 'mild' | 'medium' | 'spicy';

export interface ChatSession {
  id: string;
  personaId: string;
  userId: string;
  spicyLevel: SpicyLevel;
  messages: Message[];
  coachFeedback: CoachFeedback[];
  createdAt: string;
  updatedAt: string;
}

export interface UserData {
  id: string;
  sessions: string[];
  createdAt: string;
  lastVisit: string;
}
