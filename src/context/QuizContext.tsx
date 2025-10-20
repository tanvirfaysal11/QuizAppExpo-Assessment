import React, { createContext, useState, ReactNode } from 'react';
import { QuizContextType } from '../data/types';

export const QuizContext = createContext<QuizContextType>({
  lastScore: null,
  setLastScore: () => {},
});

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [lastScore, setLastScore] = useState<number | null>(null);
  return (
    <QuizContext.Provider value={{ lastScore, setLastScore }}>
      {children}
    </QuizContext.Provider>
  );
};
