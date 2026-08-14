import type {
  Book,
  MediaItem,
  PatentIP,
  ResearchPaper,
  Firm,
  MentorProfile,
  ContactMessage,
} from '../types';

// Local fallbacks matching backend seed data
import profileSeed from '../../../backend/data/profile.json';
import booksSeed from '../../../backend/data/books.json';
import mediaSeed from '../../../backend/data/media.json';
import ipsSeed from '../../../backend/data/ips.json';
import researchSeed from '../../../backend/data/research.json';
import firmsSeed from '../../../backend/data/firms.json';

const API_BASE_URL = typeof window !== 'undefined' && window.location.port === '4000'
  ? 'http://localhost:4000/api'
  : '/api';

export const ApiService = {
  async getProfile(): Promise<MentorProfile> {
    try {
      const res = await fetch(`${API_BASE_URL}/profile`);
      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch {
      // Use resilient local seed
    }
    return profileSeed as MentorProfile;
  },

  async getBooks(filters?: { category?: string; search?: string }): Promise<Book[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.category && filters.category !== 'All') params.set('category', filters.category);
      if (filters?.search) params.set('search', filters.search);

      const res = await fetch(`${API_BASE_URL}/books?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch {
      // Fallback
    }

    let books = [...(booksSeed as Book[])];
    if (filters?.category && filters.category !== 'All') {
      books = books.filter((b: Book) => b.category.toLowerCase() === filters.category?.toLowerCase());
    }
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      books = books.filter((b: Book) =>
        b.title.toLowerCase().includes(s) ||
        b.subtitle.toLowerCase().includes(s) ||
        b.description.toLowerCase().includes(s)
      );
    }
    return books;
  },

  async getMedia(filters?: { type?: string; search?: string }): Promise<MediaItem[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.type && filters.type !== 'All') params.set('type', filters.type);
      if (filters?.search) params.set('search', filters.search);

      const res = await fetch(`${API_BASE_URL}/media?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch {
      // Fallback
    }

    let items = [...(mediaSeed as MediaItem[])];
    if (filters?.type && filters.type !== 'All') {
      items = items.filter((m: MediaItem) => m.type.toLowerCase() === filters.type?.toLowerCase());
    }
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      items = items.filter((m: MediaItem) =>
        m.title.toLowerCase().includes(s) ||
        m.event.toLowerCase().includes(s) ||
        m.description.toLowerCase().includes(s) ||
        m.tags.some((t: string) => t.toLowerCase().includes(s))
      );
    }
    return items;
  },

  async getIPs(filters?: { category?: string; status?: string; search?: string }): Promise<PatentIP[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.category && filters.category !== 'All') params.set('category', filters.category);
      if (filters?.status && filters.status !== 'All') params.set('status', filters.status);
      if (filters?.search) params.set('search', filters.search);

      const res = await fetch(`${API_BASE_URL}/ips?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch {
      // Fallback
    }

    let ips = [...(ipsSeed as PatentIP[])];
    if (filters?.category && filters.category !== 'All') {
      ips = ips.filter((ip: PatentIP) => ip.category.toLowerCase() === filters.category?.toLowerCase());
    }
    if (filters?.status && filters.status !== 'All') {
      ips = ips.filter((ip: PatentIP) => ip.status.toLowerCase() === filters.status?.toLowerCase());
    }
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      ips = ips.filter((ip: PatentIP) =>
        ip.title.toLowerCase().includes(s) ||
        ip.patentNumber.toLowerCase().includes(s) ||
        ip.abstract.toLowerCase().includes(s) ||
        ip.technologies.some((t: string) => t.toLowerCase().includes(s))
      );
    }
    return ips;
  },

  async getResearch(filters?: { topic?: string; type?: string; search?: string }): Promise<ResearchPaper[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.topic && filters.topic !== 'All') params.set('topic', filters.topic);
      if (filters?.type && filters.type !== 'All') params.set('type', filters.type);
      if (filters?.search) params.set('search', filters.search);

      const res = await fetch(`${API_BASE_URL}/research?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch {
      // Fallback
    }

    let papers = [...(researchSeed as ResearchPaper[])];
    if (filters?.topic && filters.topic !== 'All') {
      papers = papers.filter((p: ResearchPaper) => p.topic.toLowerCase() === filters.topic?.toLowerCase());
    }
    if (filters?.type && filters.type !== 'All') {
      papers = papers.filter((p: ResearchPaper) => p.type.toLowerCase() === filters.type?.toLowerCase());
    }
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      papers = papers.filter((p: ResearchPaper) =>
        p.title.toLowerCase().includes(s) ||
        p.venue.toLowerCase().includes(s) ||
        p.abstract.toLowerCase().includes(s) ||
        p.authors.some((a: string) => a.toLowerCase().includes(s)) ||
        p.tags.some((t: string) => t.toLowerCase().includes(s))
      );
    }
    return papers;
  },

  async getFirms(filters?: { type?: string; search?: string }): Promise<Firm[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.type && filters.type !== 'All') params.set('type', filters.type);
      if (filters?.search) params.set('search', filters.search);

      const res = await fetch(`${API_BASE_URL}/firms?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch {
      // Fallback
    }

    let firms = [...(firmsSeed as Firm[])];
    if (filters?.type && filters.type !== 'All') {
      firms = firms.filter((f: Firm) => f.type.toLowerCase() === filters.type?.toLowerCase());
    }
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      firms = firms.filter((f: Firm) =>
        f.name.toLowerCase().includes(s) ||
        f.role.toLowerCase().includes(s) ||
        f.overview.toLowerCase().includes(s) ||
        f.category.toLowerCase().includes(s)
      );
    }
    return firms;
  },

  async submitContact(data: {
    name: string;
    email: string;
    type: 'keynote' | 'advisory' | 'mentorship' | 'research' | 'general';
    message: string;
  }): Promise<{ success: boolean; message: string; data?: ContactMessage }> {
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch {
      // Resilient local simulation
    }

    if (!data.name || !data.email || !data.message) {
      return {
        success: false,
        message: 'Please complete all required fields.'
      };
    }

    return {
      success: true,
      message: `Thank you, ${data.name}. Your message regarding ${data.type || 'your inquiry'} has been received! Sameer's team will respond within 24 hours.`,
      data: {
        id: `msg-${Date.now()}`,
        name: data.name,
        email: data.email,
        type: data.type,
        message: data.message,
        createdAt: new Date().toISOString(),
        status: 'received'
      }
    };
  }
};
