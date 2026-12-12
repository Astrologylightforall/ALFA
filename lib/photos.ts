/**
 * Real photos for the home page. Add files to public/images/ (WebP) and list them here; sections hide themselves while this is empty.
 * Use only images you own or that have a licence allowing commercial use (Unsplash, Pexels, Pixabay are fine; keep the credit if required).
 * Write alt text that describes what is in the picture.
 */
export type Photo = { src: string; alt: string; width: number; height: number; credit?: string };
export const PHOTOS: Photo[] = [];
