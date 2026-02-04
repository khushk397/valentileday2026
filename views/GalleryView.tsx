
import React from 'react';
import { GALLERY_ITEMS } from '../constants';

interface GalleryViewProps {
  onBack: () => void;
}

const GalleryView: React.FC<GalleryViewProps> = ({ onBack }) => {
  return (
    <div className="bg-pink-100 rounded-[3rem] p-8 shadow-2xl border-4 border-pink-200 min-h-[600px] flex flex-col items-center">
      <h1 className="text-4xl font-bold text-pink-700 mb-8">Look at this cutie 😭</h1>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8 w-full">
        {GALLERY_ITEMS.map((item) => (
          <div key={item.id} className="bg-white p-3 shadow-lg transform transition hover:scale-105 hover:rotate-1">
            <div className="aspect-[4/5] overflow-hidden mb-3 bg-gray-100">
              <img src={item.image} alt={item.caption} className="w-full h-full object-cover" />
            </div>
            <p className="text-center font-romantic text-xl text-gray-700">{item.caption}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onBack}
        className="mt-auto bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-full font-bold shadow-md transition-all"
      >
        ← BACK
      </button>
    </div>
  );
};

export default GalleryView;
