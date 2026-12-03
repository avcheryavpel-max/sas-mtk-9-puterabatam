import { QuizQuestion } from '../types/quiz';
import { questionsPart1 } from './questionsPart1';
import { questionsPart2 } from './questionsPart2';
import { questionsPart3 } from './questionsPart3';

export const QUESTIONS: QuizQuestion[] = [
  ...questionsPart1,
  ...questionsPart2,
  ...questionsPart3,
];
