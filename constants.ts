
import { Milestone, GalleryImage } from './types';

export const COLORS = {
  primary: '#FAF9F6', // Ivory
  secondary: '#FCE4EC', // Soft Pink
  accent: '#D4AF37', // Champagne/Gold
  text: '#4A4A48',
  textLight: '#7D7D7A'
};

export const MILESTONES: Milestone[] = [
  {
    id: 1,
    year: '2019',
    title: 'The First Encounter',
    description: 'We met at a small coffee house on a rainy Tuesday. One spilled latte led to a conversation that lasted four hours.',
    image: 'https://picsum.photos/seed/love1/800/600'
  },
  {
    id: 2,
    year: '2020',
    title: 'First Trip Together',
    description: 'Exploring the mountains of Switzerland, we realized that traveling together was our favorite thing to do.',
    image: 'https://picsum.photos/seed/love2/800/600'
  },
  {
    id: 3,
    year: '2021',
    title: 'Adopting Luna',
    description: 'Our family grew by four paws. Luna brought more joy and laughter than we ever thought possible.',
    image: 'https://picsum.photos/seed/love3/800/600'
  },
  {
    id: 4,
    year: '2023',
    title: 'The Proposal',
    description: 'Under the starlit sky of Santorini, James asked the question, and Sarah said "Absolutely Yes!"',
    image: 'https://picsum.photos/seed/love4/800/600'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, url: 'https://picsum.photos/seed/gal1/600/800', caption: 'Sunset Walks' },
  { id: 2, url: 'https://picsum.photos/seed/gal2/800/600', caption: 'Laughter shared' },
  { id: 3, url: 'https://picsum.photos/seed/gal3/700/700', caption: 'Paris Nights' },
  { id: 4, url: 'https://picsum.photos/seed/gal4/600/900', caption: 'Winter Warmth' },
  { id: 5, url: 'https://picsum.photos/seed/gal5/900/600', caption: 'The First Date' },
  { id: 6, url: 'https://picsum.photos/seed/gal6/750/750', caption: 'Cozy Mornings' }
];

export const WEDDING_DATE = new Date('2025-10-24T10:00:00');
export const VENUE = {
  name: 'The Glass House Pavilion',
  address: '123 Ethereal Gardens, Lake District, UK',
  mapUrl: 'https://maps.app.goo.gl/9nLg8P8H7zG2'
};

export const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
