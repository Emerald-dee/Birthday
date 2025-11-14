
import React from 'react';

interface DedicationPageProps {
  onNext: () => void;
}

const DedicationPage: React.FC<DedicationPageProps> = ({ onNext }) => {
  return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center p-6">
      <div className="max-w-2xl mx-auto text-center text-[#0C1A4B]">
        <h1 className="text-5xl md:text-6xl font-serif-display mb-8 fade-in">To My Mother.</h1>
        
        {/* INSTRUCTION: Replace this placeholder paragraph with your dedication. */}
        <p className="text-lg md:text-xl font-serif-garamond leading-relaxed mb-12 fade-in fade-in-delay-1">
          Here, you can write a heartfelt message. This space is for a personal dedication, a reflection on memories, and an expression of gratitude. It can be as long or as short as you wish, a quiet moment in this digital album to share your deepest feelings of love and appreciation for everything she is and everything she has done.
        </p>
        
        <p className="text-2xl font-serif-garamond text-[#0C1A4B] fade-in fade-in-delay-2">
          — Jedidiah
        </p>

        <div className="mt-16 fade-in fade-in-delay-3">
            <button onClick={onNext} className="text-[#C9A968] hover:underline">
                Continue
            </button>
        </div>
      </div>
    </div>
  );
};

export default DedicationPage;
