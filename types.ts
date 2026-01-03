import { ReactNode } from 'react';

export enum View {
  HOME = 'HOME',
  GLOSSARY = 'GLOSSARY',
  HISTORY = 'HISTORY',
  TOOLS = 'TOOLS',
  IDENTIFIER = 'IDENTIFIER',
}

export interface GlossaryItem {
  term: string;
  definition: string;
  category: 'General' | 'Geology' | 'Biology' | 'Tools';
}

export interface HistoricalEvent {
  year: string;
  title: string;
  description: string;
}

export interface ToolItem {
  name: string;
  description: string;
  icon: ReactNode;
  essential: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}