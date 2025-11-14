
export enum Page {
  LockScreen,
  Splash,
  AlbumIndex,
  AlbumPage,
  Dedication,
  Final,
}

export enum AlbumCategory {
  Childhood = 'Childhood',
  Family = 'Family',
  Milestones = 'Milestones',
  Today = 'Today',
}

export interface Photo {
  id: number;
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}
