
import React from 'react';

const FinalView: React.FC = () => {
  return (
    <div className="bg-pink-600 text-white rounded-[3rem] p-10 shadow-2xl border-4 border-pink-400 text-center flex flex-col items-center min-h-[600px] justify-center">
      <h1 className="text-4xl font-bold mb-8">You are my forever 🧿❤️!</h1>
      
      <div className="w-full max-w-sm aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl mb-8 relative border-4 border-white/20">
        <video 
          className="w-full h-full object-cover"
          autoPlay 
          loop 
          muted 
          playsInline
          poster="https://picsum.photos/400/800?random=10"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-young-couple-walking-at-a-park-2849-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute bottom-4 left-0 right-0 p-4 bg-black/40 backdrop-blur-sm">
          <p className="text-sm italic">Happy Valentine's Day!</p>
        </div>
      </div>

      <div className="max-w-md">
        <p className="text-lg leading-relaxed mb-6 italic">
          "I love you more than words can say. ❤️<br/>
          No matter where life takes us, my heart will always choose you. Thank you for being my peace, my smile, my love. This Valentine's Day and every day after, I'm grateful to call you mine."
        </p>
      </div>

      <div className="mt-4 flex gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-bounce">💖</div>
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.2s' }}>💍</div>
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.4s' }}>✨</div>
      </div>
    </div>
  );
};

export default FinalView;
