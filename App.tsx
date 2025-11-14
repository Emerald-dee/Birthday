
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Page, AlbumCategory } from './types';
import LockScreen from './components/LockScreen';
import SplashPage from './components/SplashPage';
import AlbumIndex from './components/AlbumIndex';
import PhotoAlbumPage from './components/PhotoAlbumPage';
import DedicationPage from './components/DedicationPage';
import FinalPage from './components/FinalPage';
import MusicToggle from './components/MusicToggle';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LockScreen);
  const [activeAlbum, setActiveAlbum] = useState<AlbumCategory | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [transitionState, setTransitionState] = useState<'visible' | 'fading'>('visible');

  const navigateTo = useCallback((page: Page, album?: AlbumCategory) => {
    setTransitionState('fading');
    setTimeout(() => {
      setCurrentPage(page);
      if (album) {
        setActiveAlbum(album);
      }
      setTransitionState('visible');
    }, 500); // Duration of the fade-out transition
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.play().catch(error => console.error("Audio play failed:", error));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMusicPlaying]);

  const toggleMusic = () => {
    setIsMusicPlaying(prev => !prev);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.LockScreen:
        return <LockScreen onUnlock={() => navigateTo(Page.Splash)} />;
      case Page.Splash:
        return <SplashPage onEnter={() => navigateTo(Page.AlbumIndex)} />;
      case Page.AlbumIndex:
        return <AlbumIndex onSelectAlbum={(category) => navigateTo(Page.AlbumPage, category)} />;
      case Page.AlbumPage:
        return activeAlbum && <PhotoAlbumPage category={activeAlbum} onBack={() => navigateTo(Page.AlbumIndex)} onDedication={() => navigateTo(Page.Dedication)} />;
      case Page.Dedication:
        return <DedicationPage onNext={() => navigateTo(Page.Final)} />;
      case Page.Final:
        return <FinalPage />;
      default:
        return <LockScreen onUnlock={() => navigateTo(Page.Splash)} />;
    }
  };

  const showMusicToggle = currentPage !== Page.LockScreen;

  return (
    <div className="relative min-h-screen">
      {/* INSTRUCTION: Replace with your music file path in /music/ folder */}
      <audio ref={audioRef} src="/music/song.mp3" loop />

      {showMusicToggle && (
        <MusicToggle isPlaying={isMusicPlaying} onToggle={toggleMusic} />
      )}

      <div className={`transition-opacity duration-500 ease-in-out ${transitionState === 'visible' ? 'opacity-100' : 'opacity-0'}`}>
        {renderPage()}
      </div>
    </div>
  );
};

export default App;
