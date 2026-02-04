
import React from 'react';
import { AppStep } from '../types';

interface GiftsMenuProps {
  onNavigate: (step: AppStep) => void;
}

const GiftCard: React.FC<{ title: string; icon: string; onClick: () => void }> = ({ title, icon, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl cursor-pointer transition-all transform hover:-translate-y-2 text-center"
  >
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-gray-700">{title}</h3>
  </div>
);

const GiftsMenu: React.FC<GiftsMenuProps> = ({ onNavigate }) => {
  return (
    <div className="bg-pink-100 rounded-[3rem] p-10 shadow-2xl border-4 border-pink-200">
      <h1 className="text-4xl font-bold text-pink-700 text-center mb-10">Something for You</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <GiftCard 
          title="Gift 1: Quiz" 
          icon="💖" 
          onClick={() => onNavigate(AppStep.QUIZ)} 
        />
        <GiftCard 
          title="Gift 2: Letter" 
          icon="💌" 
          onClick={() => onNavigate(AppStep.LETTER)} 
        />
        <GiftCard 
          title="Gift 3: Photos" 
          icon="🐰" 
          onClick={() => onNavigate(AppStep.GALLERY)} 
        />
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => onNavigate(AppStep.FINAL)}
          className="bg-red-500 hover:bg-red-600 text-white px-12 py-3 rounded-full font-bold shadow-lg transition-all"
        >
          FINALLY...
        </button>
      </div>
    </div>
  );
};

export default GiftsMenu;
