import { handleBooksRoute } from './books.routes.ts';
import { handleMediaRoute } from './media.routes.ts';
import { handleIPsRoute } from './ips.routes.ts';
import { handleResearchRoute } from './research.routes.ts';
import { handleFirmsRoute } from './firms.routes.ts';
import { handleContactRoute } from './contact.routes.ts';
import { handleProfileRoute } from './profile.routes.ts';

export const handleApiRequest = (path: string, req: { method: string; query?: Record<string, string>; body?: any; params?: { id?: string } }) => {
  const cleanPath = path.replace(/^\/api\/?/, '').toLowerCase();
  const segments = cleanPath.split('/').filter(Boolean);
  const resource = segments[0] || '';
  const id = segments[1];

  const enrichedReq = { ...req, params: { ...req.params, id } };

  switch (resource) {
    case 'profile':
      return handleProfileRoute(enrichedReq);
    case 'books':
      return handleBooksRoute(enrichedReq);
    case 'media':
      return handleMediaRoute(enrichedReq);
    case 'ips':
    case 'patents':
      return handleIPsRoute(enrichedReq);
    case 'research':
    case 'papers':
      return handleResearchRoute(enrichedReq);
    case 'firms':
    case 'ventures':
      return handleFirmsRoute(enrichedReq);
    case 'contact':
      return handleContactRoute(enrichedReq);
    case 'health':
      return { status: 200, data: { status: 'healthy', timestamp: new Date().toISOString(), version: '1.0.0' } };
    default:
      return { status: 404, error: `API route /api/${cleanPath} not found.` };
  }
};
