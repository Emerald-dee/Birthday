
import React from 'react';
import { MusicOnIcon, MusicOffIcon } from './Icons';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const MusicToggle: React.FC<MusicToggleProps> = ({ isPlaying, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="fixed top-4 right-4 z-50 p-3 rounded-full bg-[#F7F8FA]/80 text-[#0C1A4B] shadow-lg hover:bg-[#DDE1E8] transition-colors duration-300 backdrop-blur-sm"
      aria-label="Toggle Music"
    >
      {isPlaying ? (
        <MusicOnIcon className="w-6 h-6" />
      ) : (
        <MusicOffIcon className="w-6 h-6" />
      )}
    </button>
  );
};

export default MusicToggle;
