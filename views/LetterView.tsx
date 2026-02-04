
import React from 'react';

interface LetterViewProps {
  onBack: () => void;
}

const LetterView: React.FC<LetterViewProps> = ({ onBack }) => {
  return (
    <div className="bg-pink-100 rounded-[3rem] p-10 shadow-2xl border-4 border-pink-200 min-h-[500px] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-pink-700 mb-8">A Letter For You 🥺</h1>
      
      <div className="bg-[#fff9f0] p-8 rounded-2xl shadow-inner border border-yellow-100 max-w-lg w-full transform rotate-1">
        <p className="font-romantic text-2xl text-gray-800 mb-4">My Baby,</p>
        <p className="text-gray-700 leading-relaxed mb-6 font-medium">
          Thank you for being my person. I want to hold your hand through every season of life. You are my home. You are my everything, and I love you so so much.
          Be the same as you are and no sorry for irritating you. No one can replace you from my heart, you always be my no. 1...
        </p>
        <p className="font-romantic text-2xl text-gray-800 text-right">Forever yours, ❤️</p>
      </div>

      <button
        onClick={onBack}
        className="mt-12 bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-full font-bold shadow-md transition-all"
      >
        ← BACK
      </button>
    </div>
  );
};

export default LetterView;
