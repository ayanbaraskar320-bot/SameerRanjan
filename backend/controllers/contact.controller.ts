import type { ContactMessage } from '../models/index.ts';

// In-memory message store for backend
const messages: ContactMessage[] = [
  {
    id: 'msg-seed-1',
    name: 'Sarah Lin',
    email: 'sarah.lin@techsummit.org',
    type: 'keynote',
    message: 'We would love to invite Sameer as our headline speaker for AI & Ethics Summit 2026.',
    createdAt: new Date().toISOString(),
    status: 'responded'
  }
];

export const submitContactMessage = (data: {
  name: string;
  email: string;
  type: 'keynote' | 'advisory' | 'mentorship' | 'research' | 'general';
  message: string;
}): { success: boolean; message: string; data?: ContactMessage } => {
  if (!data.name || !data.email || !data.message) {
    return {
      success: false,
      message: 'Name, email, and message are required fields.'
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return {
      success: false,
      message: 'Please provide a valid email address.'
    };
  }

  const newMessage: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: data.name.trim(),
    email: data.email.trim(),
    type: data.type || 'general',
    message: data.message.trim(),
    createdAt: new Date().toISOString(),
    status: 'received'
  };

  messages.push(newMessage);

  return {
    success: true,
    message: `Thank you, ${newMessage.name}. Your message regarding ${newMessage.type} has been received. Sameer's team will respond within 24 hours.`,
    data: newMessage
  };
};

export const getContactMessages = () => {
  return messages;
};
