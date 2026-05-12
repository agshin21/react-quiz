import type { AnswerOption } from '../types';
import type { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswerSelect: (answer: string) => void;
  selectedAnswer: string | null;
  isAnswered: boolean;
  showResult: boolean;
}

function QuestionCard({ 
  question, 
  onAnswerSelect, 
  selectedAnswer, 
  isAnswered, 
  showResult 
}: QuestionCardProps) {
  
  const handleAnswerClick = (option: AnswerOption) => {
    if (isAnswered) return;
    onAnswerSelect(option.answer);
  };

  const getButtonClass = (option: AnswerOption) => {
    const base = "w-full p-4 rounded-lg text-left transition-all duration-200 border-2 ";
    
    if (!showResult) {
      return base + "bg-gray-800 border-gray-700 hover:border-purple-500 hover:bg-gray-750";
    }
    
    if (option.answer === selectedAnswer) {
      return base + (option.isCorrect 
        ? "bg-green-600 border-green-400"
        : "bg-red-600 border-red-400");
    }
    
    if (option.isCorrect) {
      return base + "bg-green-600/30 border-green-500";
    }
    
    return base + "bg-gray-800/50 border-gray-700 opacity-60";
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-6 shadow-xl max-w-2xl w-full mx-4">
      <h2 className="text-xl font-semibold mb-6 text-purple-300">
        {question.question.text}
      </h2>
      
      <div className="space-y-3">
        {question.answerOptions?.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerClick(option)}
            disabled={isAnswered}
            className={getButtonClass(option)}
          >
            <span className="font-medium">{option.answer}</span>
            
            {showResult && option.answer === selectedAnswer && (
              <span className="float-right">
                {option.isCorrect ? '✅' : '❌'}
              </span>
            )}
            {showResult && option.isCorrect && option.answer !== selectedAnswer && (
              <span className="float-right text-green-400">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;