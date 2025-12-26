
export interface Wish {
  id: string;
  name: string;
  message: string;
  attendees: number;
  status: 'Coming' | 'Thinking' | 'Regretfully Decline';
  timestamp: Date;
}

export interface Milestone {
  id: number;
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
}
