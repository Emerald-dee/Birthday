
import { Photo, AlbumCategory } from './types';

// INSTRUCTIONS: Replace the placeholder image URLs with your actual image paths.
// Example: src: '/images/childhood/photo1.jpg'
// The className is used for the masonry layout to span columns or rows.
export const PHOTO_ALBUMS: Record<AlbumCategory, Photo[]> = {
  [AlbumCategory.Childhood]: [
    { id: 1, src: 'https://picsum.photos/id/10/800/600', alt: 'Childhood memory 1' },
    { id: 2, src: 'https://picsum.photos/id/11/600/800', alt: 'Childhood memory 2' },
    { id: 3, src: 'https://picsum.photos/id/12/800/600', alt: 'Childhood memory 3' },
    { id: 4, src: 'https://picsum.photos/id/13/800/800', alt: 'Childhood memory 4' },
    { id: 5, src: 'https://picsum.photos/id/14/600/800', alt: 'Childhood memory 5' },
    { id: 6, src: 'https://picsum.photos/id/15/800/600', alt: 'Childhood memory 6', caption: 'First day of school.' },
    { id: 7, src: 'https://picsum.photos/id/16/600/800', alt: 'Childhood memory 7' },
  ],
  [AlbumCategory.Family]: [
    { id: 1, src: 'https://picsum.photos/id/20/800/600', alt: 'Family photo 1', caption: 'Summer vacation.' },
    { id: 2, src: 'https://picsum.photos/id/21/600/800', alt: 'Family photo 2' },
    { id: 3, src: 'https://picsum.photos/id/22/800/800', alt: 'Family photo 3' },
    { id: 4, src: 'https://picsum.photos/id/23/800/600', alt: 'Family photo 4' },
    { id: 5, src: 'https://picsum.photos/id/24/600/800', alt: 'Family photo 5' },
    { id: 6, src: 'https://picsum.photos/id/25/800/600', alt: 'Family photo 6' },
  ],
  [AlbumCategory.Milestones]: [
    { id: 1, src: 'https://picsum.photos/id/30/800/600', alt: 'Milestone 1' },
    { id: 2, src: 'https://picsum.photos/id/31/600/800', alt: 'Milestone 2' },
    { id: 3, src: 'https://picsum.photos/id/32/800/600', alt: 'Milestone 3' },
    { id: 4, src: 'https://picsum.photos/id/33/800/800', alt: 'Milestone 4' },
    { id: 5, src: 'https://picsum.photos/id/34/600/800', alt: 'Milestone 5', caption: 'Graduation Day.' },
    { id: 6, src: 'https://picsum.photos/id/35/800/600', alt: 'Milestone 6' },
  ],
  [AlbumCategory.Today]: [
    { id: 1, src: 'https://picsum.photos/id/40/800/600', alt: 'Recent photo 1' },
    { id: 2, src: 'https://picsum.photos/id/41/600/800', alt: 'Recent photo 2' },
    { id: 3, src: 'https://picsum.photos/id/42/800/800', alt: 'Recent photo 3', caption: 'A beautiful day.' },
    { id: 4, src: 'https://picsum.photos/id/43/800/600', alt: 'Recent photo 4' },
    { id: 5, src: 'https://picsum.photos/id/44/600/800', alt: 'Recent photo 5' },
    { id: 6, src: 'https://picsum.photos/id/45/800/600', alt: 'Recent photo 6' },
  ],
};
