
import React, { useState, useEffect, useCallback } from 'react';
import { AppStep } from './types';
import IntroSequence from './views/IntroSequence';
import GiftsMenu from './views/GiftsMenu';
import QuizView from './views/QuizView';
import LetterView from './views/LetterView';
import GalleryView from './views/GalleryView';
import FinalView from './views/FinalView';

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; size: string; duration: string }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => {
        const newHeart = {
          id: Date.now(),
          left: `${Math.random() * 100}%`,
          size: `${Math.random() * 20 + 10}px`,
          duration: `${Math.random() * 5 + 5}s`
        };
        return [...prev.slice(-20), newHeart];
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="heart-particle text-pink-400"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration
          }}
        >
          ❤️
        </div>
      ))}
    </>
  );
};

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.INTRO);

  const navigateTo = useCallback((step: AppStep) => {
    setCurrentStep(step);
  }, []);

  const renderContent = () => {
    switch (currentStep) {
      case AppStep.INTRO:
      case AppStep.THINK_AGAIN:
      case AppStep.ARE_YOU_SURE:
      case AppStep.SEE_THIS:
      case AppStep.CELEBRATION:
        return <IntroSequence currentStep={currentStep} onNext={navigateTo} />;
      case AppStep.GIFTS_MENU:
        return <GiftsMenu onNavigate={navigateTo} />;
      case AppStep.QUIZ:
        return <QuizView onBack={() => navigateTo(AppStep.GIFTS_MENU)} />;
      case AppStep.LETTER:
        return <LetterView onBack={() => navigateTo(AppStep.GIFTS_MENU)} />;
      case AppStep.GALLERY:
        return <GalleryView onBack={() => navigateTo(AppStep.GIFTS_MENU)} />;
      case AppStep.FINAL:
        return <FinalView />;
      default:
        return <IntroSequence currentStep={AppStep.INTRO} onNext={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-2xl">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
