
import React, { useState, useEffect } from 'react';
import { AppStep } from '../types';

interface IntroSequenceProps {
  currentStep: AppStep;
  onNext: (step: AppStep) => void;
}

const IntroSequence: React.FC<IntroSequenceProps> = ({ currentStep, onNext }) => {
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
  const [noClickCount, setNoClickCount] = useState(0);
  const [yesButtonScale, setYesButtonScale] = useState(1);

  const handleNoClick = () => {
    setNoClickCount(prev => prev + 1);
    setYesButtonScale(prev => prev + 0.5);

    if (currentStep === AppStep.INTRO) {
      onNext(AppStep.THINK_AGAIN);
    } else if (currentStep === AppStep.THINK_AGAIN) {
      onNext(AppStep.ARE_YOU_SURE);
    } else if (currentStep === AppStep.ARE_YOU_SURE) {
      onNext(AppStep.SEE_THIS);
    }

    // After a few clicks, make the 'No' button run away
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoButtonStyle({
      transform: `translate(${randomX}px, ${randomY}px)`,
      opacity: Math.max(0.2, 1 - noClickCount * 0.2),
      transition: 'all 0.2s ease-out'
    });
  };

  const stepData = {
    [AppStep.INTRO]: {
      img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZobXN2amFoaGN2bmZ0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif",
      title: "Will you be my valentine? ❤️",
      sub: "I have a special surprise waiting just for you. Will you join me on this journey?"
    },
    [AppStep.THINK_AGAIN]: {
      img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHYwbHFkZ3hnbW9xZXZ2bnRsdmZ0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/R0O61F4l3uFp4/giphy.gif",
      title: "Think again 😭",
      sub: "Please, pretty please? I promise it will be worth it! Don't break my heart..."
    },
    [AppStep.ARE_YOU_SURE]: {
      img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmZ0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/hWGBM8y5IeB1u/giphy.gif",
      title: "Are You sure 😡?",
      sub: "Think about the pizza, the movies, the late-night talks... and my poor feelings!"
    },
    [AppStep.SEE_THIS]: {
      img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3V0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/MDJ9IbM3vuzGo/giphy.gif",
      title: "See This 🥺",
      sub: "Even the cat is begging you to say yes! Look at those eyes!"
    },
    [AppStep.CELEBRATION]: {
      img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmZ0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/v1.Y2lkPTc5MGI3NjExbnRsdmZ0dmY4cXR5Z3U4bnRscThvMTh1dzZwdWxmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/1ZzNfPsc7jT24/giphy.gif",
      title: "Happy Valentine Day Baby! 💍",
      sub: "Every second with you is a celebration. You are the spark that makes my world so much brighter!"
    }
  };

  const currentData = stepData[currentStep as keyof typeof stepData] || stepData[AppStep.INTRO];

  return (
    <div className="bg-pink-100 rounded-[3rem] p-8 shadow-2xl border-4 border-pink-200 text-center transform transition-all duration-500">
      <div className="flex justify-center mb-6">
        <img src={currentData.img} alt="Cute mascot" className="w-32 h-32 object-contain" />
      </div>
      
      <h1 className="text-4xl font-bold text-pink-700 mb-4">{currentData.title}</h1>
      <p className="text-gray-600 mb-8 max-w-sm mx-auto">{currentData.sub}</p>

      {currentStep !== AppStep.CELEBRATION ? (
        <div className="flex items-center justify-center gap-4 relative h-32">
          <button
            onClick={() => onNext(AppStep.CELEBRATION)}
            style={{ transform: `scale(${yesButtonScale})` }}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-12 rounded-full shadow-lg transition-all duration-300 z-20"
          >
            YES
          </button>
          <button
            onClick={handleNoClick}
            style={noButtonStyle}
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300"
          >
            NO
          </button>
        </div>
      ) : (
        <button
          onClick={() => onNext(AppStep.GIFTS_MENU)}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transition-all"
        >
          SEE MY GIFTS →
        </button>
      )}
    </div>
  );
};

export default IntroSequence;
