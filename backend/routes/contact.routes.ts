import { submitContactMessage, getContactMessages } from '../controllers/contact.controller.ts';

export const handleContactRoute = (req: { method: string; body?: any }) => {
  if (req.method === 'POST') {
    if (!req.body) {
      return { status: 400, error: 'Request body is required.' };
    }
    const result = submitContactMessage(req.body);
    return {
      status: result.success ? 201 : 400,
      data: result
    };
  }

  if (req.method === 'GET') {
    const msgs = getContactMessages();
    return { status: 200, count: msgs.length, data: msgs };
  }

  return { status: 405, error: 'Method not allowed' };
};
