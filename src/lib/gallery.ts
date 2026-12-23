import type { ImageMetadata } from 'astro';
import captionsData from '@/assets/gallery/captions.json';

export type GalleryCategory = 'facility' | 'auto-repair' | 'auto-body';

export interface GalleryPhoto {
  id: string;
  filename: string;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  alt: string;
  image: ImageMetadata;
  order: number;
}

interface CaptionOverride {
  title?: string;
  alt?: string;
  order?: number;
}

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  facility: 'Facilities',
  'auto-repair': 'Auto Repair',
  'auto-body': 'Auto Body',
};

const captions = captionsData as Record<string, CaptionOverride>;

// Auto-discover EVERY image uploaded into src/assets/gallery/** (case-insensitive extensions)
const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/gallery/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

function titleFromFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, '');
  const withoutNumericPrefix = withoutExt.replace(/^\d+[-_\s]*/, '');
  return withoutNumericPrefix
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

export function getGalleryPhotos(): GalleryPhoto[] {
  const photos: GalleryPhoto[] = [];

  for (const [path, mod] of Object.entries(imageModules)) {
    const parts = path.split('/');
    const filename = parts[parts.length - 1] ?? '';
    const folder = parts[parts.length - 2] ?? 'facility';
    const category: GalleryCategory =
      folder === 'auto-repair' || folder === 'auto-body' || folder === 'facility'
        ? folder
        : 'facility';

    const override = captions[filename] ?? {};
    const inferredTitle = titleFromFilename(filename) || 'PCS Automotive & Auto Body';
    const title = override.title ?? inferredTitle;
    const alt =
      override.alt ??
      `${title} at PCS Automotive & Auto Body in Cleveland, OH`;

    photos.push({
      id: `${category}-${filename.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      filename,
      category,
      categoryLabel: CATEGORY_LABELS[category],
      title,
      alt,
      image: mod.default,
      order: override.order ?? 100,
    });
  }

  return photos.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.filename.localeCompare(b.filename);
  });
}
