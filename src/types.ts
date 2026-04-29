export type Level = 'N5' | 'N4';

export type ContentKind = 'vocab' | 'grammar' | 'reading' | 'kanji';

export interface VocabItem {
  id: string;
  level: Level;
  word: string;
  reading: string;
  pos: string;
  meaningMy: string;
  noteMy?: string;
  exampleJp?: string;
  category: string;
}

export interface GrammarExample {
  jp: string;
  reading?: string;
}

export interface GrammarQuiz {
  promptMy: string;
  choicesJp: string[];
  correctIndex: number;
  explainMy: string;
}

export interface GrammarItem {
  id: string;
  level: Level;
  titleMy: string;
  summaryMy: string;
  explanationMy: string;
  examples: GrammarExample[];
  quiz: GrammarQuiz;
}

export interface ReadingItem {
  id: string;
  level: Level;
  titleMy: string;
  passageJp: string;
  questionMy: string;
  choicesJp: string[];
  correctIndex: number;
  explanationMy: string;
}

export interface KanjiItem {
  id: string;
  level: Level;
  char: string;
  onYomi: string;
  kunYomi: string;
  meaningMy: string;
}
