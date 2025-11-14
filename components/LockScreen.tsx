
import React, { useState, useEffect } from 'react';

interface LockScreenProps {
  onUnlock: () => void;
}

const calculateTimeLeft = () => {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const difference = midnight.getTime() - now.getTime();

  let timeLeft = {};

  if (difference > 0) {
    timeLeft = {
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return { timeLeft, difference };
};

const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft().timeLeft);

  useEffect(() => {
    const timer = setTimeout(() => {
      const { timeLeft: newTimeLeft, difference } = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
      if (difference <= 0) {
        onUnlock();
      }
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = Object.entries(timeLeft).map(([interval, value]) => (
    <div key={interval} className="text-center">
      <span className="text-4xl md:text-6xl font-serif-display tracking-wider">
        {String(value as number).padStart(2, '0')}
      </span>
      <span className="block text-xs md:text-sm uppercase tracking-widest text-[#DDE1E8]/70">{interval}</span>
    </div>
  ));

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0C1A4B] text-[#F7F8FA] p-4">
      <div className="text-center fade-in">
        <h1 className="text-5xl md:text-7xl font-serif-display mb-4">A Gift Awaits.</h1>
        <p className="text-lg text-[#DDE1E8] mb-12">For the best experience, please connect to a speaker or headphones.</p>
      </div>

      <div className="flex space-x-4 md:space-x-8 my-12 fade-in fade-in-delay-1">
        {timerComponents.length ? timerComponents : <span>Unlocking...</span>}
      </div>

      <div className="mt-12 fade-in fade-in-delay-2">
        <div className="w-4 h-4 bg-[#C9A968] rounded-full animate-heartbeat"></div>
      </div>
    </div>
  );
};

export default LockScreen;
