import { getProfile } from '../controllers/profile.controller.ts';

export const handleProfileRoute = (req: { method: string }) => {
  if (req.method === 'GET') {
    const profile = getProfile();
    return { status: 200, data: profile };
  }
  return { status: 405, error: 'Method not allowed' };
};
