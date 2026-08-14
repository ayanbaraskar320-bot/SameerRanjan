import { getMedia, getMediaById } from '../controllers/media.controller.ts';

export const handleMediaRoute = (req: { method: string; query?: Record<string, string>; params?: { id?: string } }) => {
  if (req.method === 'GET') {
    if (req.params?.id) {
      const item = getMediaById(req.params.id);
      return item ? { status: 200, data: item } : { status: 404, error: 'Media recording not found' };
    }
    const items = getMedia(req.query);
    return { status: 200, count: items.length, data: items };
  }
  return { status: 405, error: 'Method not allowed' };
};
