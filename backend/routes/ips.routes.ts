import { getIPs, getIPById } from '../controllers/ips.controller.ts';

export const handleIPsRoute = (req: { method: string; query?: Record<string, string>; params?: { id?: string } }) => {
  if (req.method === 'GET') {
    if (req.params?.id) {
      const ip = getIPById(req.params.id);
      return ip ? { status: 200, data: ip } : { status: 404, error: 'Patent/IP asset not found' };
    }
    const ips = getIPs(req.query);
    return { status: 200, count: ips.length, data: ips };
  }
  return { status: 405, error: 'Method not allowed' };
};
