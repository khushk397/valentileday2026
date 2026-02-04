
import React, { useState } from 'react';
import { QUESTIONS } from '../constants';

interface QuizViewProps {
  onBack: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ onBack }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [error, setError] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (optionIdx: number) => {
    if (optionIdx === QUESTIONS[currentIdx].correctIndex) {
      setError('');
      if (currentIdx < QUESTIONS.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        setIsFinished(true);
      }
    } else {
      setError('Ooho, please try again. 😜');
    }
  };

  return (
    <div className="bg-pink-100 rounded-[3rem] p-10 shadow-2xl border-4 border-pink-200 min-h-[500px] flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-pink-700 mb-8">Quiz for you 😚</h1>
      
      {!isFinished ? (
        <div className="w-full max-w-md">
          <p className="text-xl font-semibold text-gray-800 mb-6">{QUESTIONS[currentIdx].text}</p>
          <div className="space-y-3">
            {QUESTIONS[currentIdx].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className="w-full bg-white hover:bg-pink-50 text-gray-700 font-medium py-4 px-6 rounded-2xl shadow transition-all border border-pink-100 active:scale-95"
              >
                {opt}
              </button>
            ))}
          </div>
          {error && <p className="text-red-500 mt-4 font-bold">{error}</p>}
          {currentIdx > 0 && !error && (
            <p className="text-green-600 mt-4 font-bold">Correct! You're so smart! ✨</p>
          )}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-3xl font-bold text-pink-600 mb-8">Yay! You passed the test! You really love me! 💖💍</p>
          <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZobXN2amFoaGN2bmZ0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/v1.Y2lkPTc5MGI3NjExbnRsdmZ0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/1ZzNfPsc7jT24/giphy.gif" alt="Happy" className="w-48 mx-auto mb-8" />
        </div>
      )}

      <button
        onClick={onBack}
        className="mt-12 bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-full font-bold shadow-md transition-all"
      >
        ← BACK
      </button>
    </div>
  );
};

export default QuizView;
