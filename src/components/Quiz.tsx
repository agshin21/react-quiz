import type { Question, QuizState } from '../types';
import { useEffect, useState } from 'react';

import QuestionCard from './QuestionCard';
import { getQuestions } from '../services/api';

function Quiz() {
  const [state, setState] = useState<QuizState>({
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    selectedAnswer: null,
    isAnswered: false,
    isFinished: false,
    hasWrongAnswer: false
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const questions = await getQuestions(10);
        setState(prev => ({ ...prev, questions }));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchQuestions();
  }, []);

  const handleAnswerSelect = (answer: string) => {
    const currentQuestion = state.questions[state.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;
    
    if (!isCorrect) {
      setState(prev => ({
        ...prev,
        selectedAnswer: answer,
        isAnswered: true,
        hasWrongAnswer: true,
        isFinished: true
      }));
      return;
    }
    
    setState(prev => ({
      ...prev,
      selectedAnswer: answer,
      isAnswered: true,
      score: prev.score + 1
    }));
  };

  const handleNextQuestion = () => {
    if (state.hasWrongAnswer) {
      handleRestart();
      return;
    }

    if (state.currentQuestionIndex < state.questions.length - 1) {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        isAnswered: false
      }));
    } else {
      setState(prev => ({ ...prev, isFinished: true }));
    }
  };

  const handleRestart = async () => {
    setLoading(true);
    try {
      const questions = await getQuestions(10);
      setState({
        questions,
        currentQuestionIndex: 0,
        score: 0,
        selectedAnswer: null,
        isAnswered: false,
        isFinished: false,
        hasWrongAnswer: false
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-400 mb-4">Error: {error}</p>
        <button 
          onClick={handleRestart}
          className="px-6 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
        >
          Try again
        </button>
      </div>
    );
  }

  if (state.isFinished) {
    if (state.hasWrongAnswer) {
      return (
        <div className="text-center py-10 px-4">
          <h2 className="text-3xl font-bold text-red-400 mb-4">Game over</h2>
          <p className="text-xl mb-2 text-gray-300">Wrong answer</p>
          <p className="text-lg mb-6 text-gray-400">
            Score: {state.score} / {state.currentQuestionIndex + 1}
          </p>
          <button 
            onClick={handleRestart}
            className="px-8 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition font-medium text-lg"
          >
            Try again
          </button>
        </div>
      );
    }

    return (
      <div className="text-center py-10 px-4">
        <h2 className="text-4xl font-bold text-green-400 mb-4">🎉 Congratulations!</h2>
        <p className="text-xl mb-2 text-gray-300">All answers is correct!</p>
        <p className="text-2xl mb-6 font-bold text-purple-400">
          Skor: {state.score} / {state.questions.length}
        </p>
        <button 
          onClick={handleRestart}
          className="px-8 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition font-medium text-lg"
        >
          New game
        </button>
      </div>
    );
  }

  const currentQuestion = state.questions[state.currentQuestionIndex];
  
  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <div className="mb-6 flex items-center justify-between text-sm text-gray-400">
        <span>Question {state.currentQuestionIndex + 1} / {state.questions.length}</span>
        <span>Score: {state.score}</span>
      </div>
      
      <div className="w-full bg-gray-800 rounded-full h-2 mb-8">
        <div 
          className="bg-purple-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%` }}
        />
      </div>

      <QuestionCard
        question={currentQuestion}
        onAnswerSelect={handleAnswerSelect}
        selectedAnswer={state.selectedAnswer}
        isAnswered={state.isAnswered}
        showResult={state.isAnswered}
      />

      {state.isAnswered && (
        <div className="mt-6 text-center">
          <button
            onClick={handleNextQuestion}
            className="px-8 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition font-medium text-lg"
          >
            {state.hasWrongAnswer ? 'Try again' : 
             state.currentQuestionIndex < state.questions.length - 1 ? 'Next question' : 'See the result'}
          </button>
        </div>
      )}
    </div>
  );
}

export default Quiz;