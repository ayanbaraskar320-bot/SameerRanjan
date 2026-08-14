import { getResearch, getResearchById } from '../controllers/research.controller.ts';

export const handleResearchRoute = (req: { method: string; query?: Record<string, string>; params?: { id?: string } }) => {
  if (req.method === 'GET') {
    if (req.params?.id) {
      const paper = getResearchById(req.params.id);
      return paper ? { status: 200, data: paper } : { status: 404, error: 'Research publication not found' };
    }
    const papers = getResearch(req.query);
    return { status: 200, count: papers.length, data: papers };
  }
  return { status: 405, error: 'Method not allowed' };
};
