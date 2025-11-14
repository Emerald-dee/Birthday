
import React from 'react';
import { AlbumCategory } from '../types';

interface AlbumIndexProps {
  onSelectAlbum: (category: AlbumCategory) => void;
}

const AlbumCard: React.FC<{ category: AlbumCategory; onClick: () => void; delay: string; }> = ({ category, onClick, delay }) => (
  <div className={`bg-white rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300 ease-in-out transform hover:-translate-y-2 cursor-pointer overflow-hidden fade-in ${delay}`} onClick={onClick}>
    <div className="p-12 text-center">
      <h2 className="text-3xl font-serif-display text-[#0C1A4B]">{category}</h2>
    </div>
  </div>
);

const AlbumIndex: React.FC<AlbumIndexProps> = ({ onSelectAlbum }) => {
  const categories = [
    { category: AlbumCategory.Childhood, delay: 'fade-in-delay-1'},
    { category: AlbumCategory.Family, delay: 'fade-in-delay-2'},
    { category: AlbumCategory.Milestones, delay: 'fade-in-delay-3'},
    { category: AlbumCategory.Today, delay: 'fade-in-delay-4'},
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        <h1 className="text-center text-5xl font-serif-display text-[#0C1A4B] mb-12 fade-in">The Chapters of a Life</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map(item => (
            <AlbumCard 
              key={item.category} 
              category={item.category} 
              onClick={() => onSelectAlbum(item.category)}
              delay={item.delay}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlbumIndex;
