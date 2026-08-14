export type TabType = 'home' | 'books' | 'media' | 'ips' | 'research' | 'firms';

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  year: number;
  publisher: string;
  isbn?: string;
  pages: number;
  category: 'AI Ethics' | 'Computational Neurology' | 'Career & Leadership' | 'Machine Learning';
  featured?: boolean;
  coverImage?: string;
  description: string;
  shortSummary: string;
  chapters: { number: number; title: string; summary: string }[];
  endorsements: { quote: string; author: string; title: string }[];
  purchaseLinks: { label: string; url: string; platform: string }[];
  samplePdfUrl?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'Keynote' | 'Podcast' | 'Panel' | 'Guest Lecture' | 'Fireside Chat';
  event: string;
  date: string;
  duration: string;
  location: string;
  thumbnailUrl?: string;
  mediaUrl?: string;
  mediaType: 'video' | 'audio';
  description: string;
  keyTimestamps: { time: string; topic: string }[];
  keyTakeaways: string[];
  tags: string[];
  slideDeckUrl?: string;
  featured?: boolean;
}

export interface PatentIP {
  id: string;
  patentNumber: string;
  title: string;
  jurisdiction: string;
  status: 'Granted' | 'Published' | 'Pending' | 'Open Source Framework';
  filingDate: string;
  grantDate?: string;
  inventors: string[];
  assignee: string;
  category: 'Algorithmic Fairness' | 'Computational Neurology' | 'Machine Learning Systems' | 'Data Privacy';
  abstract: string;
  keyClaims: string[];
  significance: string;
  technologies: string[];
  pdfUrl?: string;
  citationsCount: number;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: 'Journal' | 'Conference' | 'Preprint' | 'Doctoral Monograph';
  topic: 'Computational Neurology' | 'Fair ML & Bias Elimination' | 'Clinical AI' | 'Neural Systems';
  abstract: string;
  methodology: string;
  keyFindings: string[];
  doi?: string;
  pdfUrl?: string;
  bibtex: string;
  citationCount: number;
  featured?: boolean;
  tags: string[];
}

export interface Firm {
  id: string;
  name: string;
  role: string;
  tenure: string;
  type: 'Founded Venture' | 'Advisory & Governance' | 'Venture Lab' | 'Partner';
  category: string;
  tagline: string;
  overview: string;
  impactMetrics: { value: string; label: string }[];
  technologies: string[];
  caseStudy: {
    challenge: string;
    solution: string;
    result: string;
  };
  websiteUrl: string;
  logoText: string;
  featured?: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  type: 'keynote' | 'advisory' | 'mentorship' | 'research' | 'general';
  message: string;
  createdAt: string;
  status: 'received' | 'in_review' | 'responded';
}

export interface MentorProfile {
  name: string;
  credentials: string;
  title: string;
  roles: string[];
  tagline: string;
  philosophy: {
    quote: string;
    subtext: string;
  };
  stats: {
    keynotes: string;
    mentees: string;
    countries: string;
    patents: string;
    citations: string;
    books: string;
  };
  affiliations: { name: string; role: string }[];
  contact: {
    email: string;
    bookingEmail: string;
    responseTime: string;
    location: string;
  };
  socials: {
    platform: string;
    handle: string;
    url: string;
    icon: string;
  }[];
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'warning';
  message: string;
}
