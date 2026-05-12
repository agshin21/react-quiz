import type { AnswerOption } from '../types';
import type { Question } from '../types';
import axios from 'axios';

const API_BASE = 'https://the-trivia-api.com/v2/questions';

const prepareQuestion = (q: any): Question => {
  const allAnswers: AnswerOption[] = [
    { answer: q.correctAnswer, isCorrect: true },
    ...q.incorrectAnswers.map((ans: string) => ({ answer: ans, isCorrect: false }))
  ];
  
  for (let i = allAnswers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
  }
  
  return {
    ...q,
    answerOptions: allAnswers
  };
};

export const getQuestions = async (limit: number = 10): Promise<Question[]> => {
  try {
    const response = await axios.get(API_BASE, {
      params: {
        limit: limit,
        type: 'multiple'
      }
    });
    
    const rawQuestions = response.data.questions || response.data;
    
    if (!rawQuestions || rawQuestions.length === 0) {
      throw new Error('Suallar tapılmadı');
    }
    
    return rawQuestions.map(prepareQuestion);
  } catch (error: any) {
    console.error('API error:', error);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
    throw new Error(error.message || 'Sualları yükləmək alınmadı');
  }
};