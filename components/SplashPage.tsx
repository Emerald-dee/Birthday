
import React from 'react';

interface SplashPageProps {
  onEnter: () => void;
}

const SplashPage: React.FC<SplashPageProps> = ({ onEnter }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F7F8FA] p-4">
      <div className="w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto text-center">
        {/* INSTRUCTION: Replace with your hero image path */}
        <div className="mb-8 shadow-2xl rounded-lg overflow-hidden fade-in">
          <img 
            src="https://picsum.photos/id/1027/800/1000" 
            alt="A life of grace" 
            className="w-full h-full object-cover filter grayscale"
            loading="lazy"
          />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-serif-display text-[#0C1A4B] mb-8 fade-in fade-in-delay-1">
          Celebrating a Life of Grace.
        </h1>

        <button
          onClick={onEnter}
          className="px-8 py-3 text-lg font-medium text-[#0C1A4B] bg-transparent border-2 border-[#C9A968] hover:bg-[#C9A968] hover:text-[#F7F8FA] transition-all duration-300 ease-in-out rounded-sm shadow-lg fade-in fade-in-delay-2"
        >
          Enter Album
        </button>
      </div>
    </div>
  );
};

export default SplashPage;
