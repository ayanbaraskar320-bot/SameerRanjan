import { getFirms, getFirmById } from '../controllers/firms.controller.ts';

export const handleFirmsRoute = (req: { method: string; query?: Record<string, string>; params?: { id?: string } }) => {
  if (req.method === 'GET') {
    if (req.params?.id) {
      const firm = getFirmById(req.params.id);
      return firm ? { status: 200, data: firm } : { status: 404, error: 'Firm/venture not found' };
    }
    const firms = getFirms(req.query);
    return { status: 200, count: firms.length, data: firms };
  }
  return { status: 405, error: 'Method not allowed' };
};
