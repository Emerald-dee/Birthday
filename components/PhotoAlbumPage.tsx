
import React from 'react';
import { AlbumCategory, Photo } from '../types';
import { PHOTO_ALBUMS } from '../constants';
import { ChevronLeftIcon } from './Icons';

interface PhotoAlbumPageProps {
  category: AlbumCategory;
  onBack: () => void;
  onDedication: () => void;
}

const PhotoItem: React.FC<{ photo: Photo; index: number }> = ({ photo, index }) => (
  <figure className={`fade-in`} style={{ animationDelay: `${index * 100}ms` }}>
    <img 
      src={photo.src} 
      alt={photo.alt}
      loading="lazy"
      className="w-full h-auto object-cover rounded-md shadow-lg"
    />
    {photo.caption && (
      <figcaption className="text-center mt-2 text-sm text-[#0C1A4B]/70 italic">
        {photo.caption}
      </figcaption>
    )}
  </figure>
);

const PhotoAlbumPage: React.FC<PhotoAlbumPageProps> = ({ category, onBack, onDedication }) => {
  const photos = PHOTO_ALBUMS[category];
  const scrollPhotos = photos.slice(0, 3);
  const masonryPhotos = photos.slice(3);

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0C1A4B] p-4 sm:p-6 md:p-8">
      <header className="relative flex items-center justify-between max-w-7xl mx-auto mb-12 fade-in">
        <button onClick={onBack} className="flex items-center text-[#0C1A4B] hover:text-[#C9A968] transition-colors duration-300">
          <ChevronLeftIcon className="w-8 h-8"/>
          <span className="ml-2 text-lg">Back to Albums</span>
        </button>
        <h1 className="text-4xl sm:text-5xl font-serif-display text-center absolute left-1/2 -translate-x-1/2">{category}</h1>
      </header>
      
      <main className="max-w-7xl mx-auto">
        {/* Horizontal Scroll Section */}
        <section className="mb-16">
          <div className="flex overflow-x-auto space-x-6 pb-6">
            {scrollPhotos.map((photo, index) => (
              <div key={photo.id} className="flex-shrink-0 w-4/5 sm:w-2/3 md:w-1/2 lg:w-1/3 fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                <img 
                  src={photo.src} 
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-lg shadow-xl" 
                />
              </div>
            ))}
          </div>
        </section>

        {/* Masonry Layout Section */}
        <section className="mb-16">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-6">
            {masonryPhotos.map((photo, index) => (
              <div key={photo.id} className="mb-6 break-inside-avoid">
                <PhotoItem photo={photo} index={index} />
              </div>
            ))}
          </div>
        </section>

        {category === AlbumCategory.Today && (
            <div className="text-center py-12 fade-in fade-in-delay-4">
                 <button
                    onClick={onDedication}
                    className="px-8 py-3 text-lg font-medium text-[#0C1A4B] bg-transparent border-2 border-[#C9A968] hover:bg-[#C9A968] hover:text-[#F7F8FA] transition-all duration-300 ease-in-out rounded-sm shadow-lg"
                 >
                    A Note of Gratitude
                </button>
            </div>
        )}
      </main>
    </div>
  );
};

export default PhotoAlbumPage;
