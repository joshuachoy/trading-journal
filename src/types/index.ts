export interface TradingSession {
  id: string;
  date: string; // ISO date
  title: string;
  journal: string; // Markdown/rich text
  pnl: number; // In dollars
  tags: string[];
  failureModes: string[];
  conviction: 1 | 2 | 3 | 4 | 5;
  trades?: Trade[];
  notes?: string;
}

export interface Trade {
  id: string;
  pair: string;
  side: 'long' | 'short';
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  status: 'open' | 'closed';
}

export interface CoreRule {
  id?: number;
  rule: string;
}

export interface SizingLevel {
  conviction: string;
  size: string;
}

export interface Config {
  rules: string[];
  sizing: SizingLevel[];
  patterns: string[];
}

export interface Insight {
  id: string;
  date: string;
  content: string;
  tags?: string[];
}

export interface MacroInsight {
  id: string;
  date: string;
  theme: string;
  content: string;
  regime?: string;
}

export interface AppData {
  config: Config;
  sessions: TradingSession[];
  insights: Insight[];
  macro: MacroInsight[];
}

export interface DailyPnL {
  date: string;
  pnl: number;
  sessions: number;
}

export interface PatternFrequency {
  pattern: string;
  frequency: number;
  percentage: number;
}
