export type Lang = 'ar' | 'fr' | 'en' | 'es';

export type PageId = 'home' | 'experience' | 'spaces' | 'reserve';

export type ThemeMode = 'system' | 'light' | 'dark';

export type TransportChoice = 'car' | 'need';

export type VisitType = '' | 'fam' | 'cpl' | 'fr' | 'grp';

export interface GalleryItem {
  id: 'g1' | 'g2' | 'g3' | 'g4';
  src: string;
  layoutClass: string;
}

export type ExtraGalleryId =
  | 'e1'
  | 'e2'
  | 'e3'
  | 'e4'
  | 'e5'
  | 'e6'
  | 'e7'
  | 'e8';

export interface ExtraGalleryItem {
  id: ExtraGalleryId;
  src: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: '/image/WhatsApp Image 2026-11-30 at 16.28.12 (1).jpeg',
    layoutClass: 'gal-wide',
  },
  {
    id: 'g2',
    src: '/image/WhatsApp Image 2026-11-30 at 16.28.12 (2).jpeg',
    layoutClass: 'gal-tall',
  },
  {
    id: 'g3',
    src: '/image/WhatsApp Image 2026-11-30 at 16.28.13 (5).jpeg',
    layoutClass: '',
  },
  {
    id: 'g4',
    src: '/image/WhatsApp Image 2026-11-30 at 16.28.13 (1).jpeg',
    layoutClass: '',
  },
];

export const EXTRA_GALLERY_ITEMS: ExtraGalleryItem[] = [
  { id: 'e1', src: '/image/WhatsApp Image 2026-11-30 at 16.28.08 (2).jpeg' },
  { id: 'e2', src: '/image/WhatsApp Image 2026-11-30 at 16.28.09 (2).jpeg' },
  { id: 'e3', src: '/image/WhatsApp Image 2026-11-30 at 16.28.13 (2).jpeg' },
  { id: 'e4', src: '/image/WhatsApp Image 2026-11-30 at 16.28.13 (3).jpeg' },
  { id: 'e5', src: '/image/WhatsApp Image 2026-11-30 at 16.28.13 (4).jpeg' },
  { id: 'e6', src: '/image/WhatsApp Image 2026-11-30 at 16.28.13 (7).jpeg' },
  { id: 'e7', src: '/image/WhatsApp Image 2026-11-30 at 16.28.10.jpeg' },
  { id: 'e8', src: '/image/WhatsApp Image 2026-11-30 at 16.28.07.jpeg' },
];

export const WHATSAPP_NUMBER = '212774634802';
export const WHATSAPP_DISPLAY = '+212 774 634 802';
export const WHATSAPP_LOGO_SRC = '/assets/aistudio/images__1__b8d36cb5.jfif';
