export interface QuizScreenProps {
    route: { params: { category: string } };
}

export type CategoryType = 'HTML' | 'CSS' | 'JavaScript' | 'React' | 'React Native';

export interface QuizContextType {
    lastScore: number | null;
    setLastScore: (score: number) => void;
}