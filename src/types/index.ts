export interface Question {
  id: string;
  question: {
    text: string;
  };
  correctAnswer: string;
  incorrectAnswers: string[];
  answerOptions?: AnswerOption[];
}

export interface AnswerOption {
  answer: string;
  isCorrect: boolean;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  selectedAnswer: string | null;
  isAnswered: boolean;
  isFinished: boolean;
  hasWrongAnswer: boolean;
}