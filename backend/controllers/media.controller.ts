import mediaData from '../data/media.json' with { type: 'json' };
import type { MediaItem } from '../models/index.ts';

export const getMedia = (query?: { type?: string; search?: string }) => {
  let items = [...(mediaData as MediaItem[])];

  if (query?.type && query.type !== 'All') {
    items = items.filter((m: MediaItem) => m.type.toLowerCase() === query.type?.toLowerCase());
  }

  if (query?.search) {
    const s = query.search.toLowerCase();
    items = items.filter((m: MediaItem) =>
      m.title.toLowerCase().includes(s) ||
      m.event.toLowerCase().includes(s) ||
      m.description.toLowerCase().includes(s) ||
      m.tags.some((t: string) => t.toLowerCase().includes(s))
    );
  }

  return items;
};

export const getMediaById = (id: string) => {
  return (mediaData as MediaItem[]).find((m: MediaItem) => m.id === id);
};
