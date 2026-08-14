import researchData from '../data/research.json' with { type: 'json' };
import type { ResearchPaper } from '../models/index.ts';

export const getResearch = (query?: { topic?: string; type?: string; search?: string }) => {
  let papers = [...(researchData as ResearchPaper[])];

  if (query?.topic && query.topic !== 'All') {
    papers = papers.filter((p: ResearchPaper) => p.topic.toLowerCase() === query.topic?.toLowerCase());
  }

  if (query?.type && query.type !== 'All') {
    papers = papers.filter((p: ResearchPaper) => p.type.toLowerCase() === query.type?.toLowerCase());
  }

  if (query?.search) {
    const s = query.search.toLowerCase();
    papers = papers.filter((p: ResearchPaper) =>
      p.title.toLowerCase().includes(s) ||
      p.venue.toLowerCase().includes(s) ||
      p.abstract.toLowerCase().includes(s) ||
      p.authors.some((a: string) => a.toLowerCase().includes(s)) ||
      p.tags.some((t: string) => t.toLowerCase().includes(s))
    );
  }

  return papers;
};

export const getResearchById = (id: string) => {
  return (researchData as ResearchPaper[]).find((p: ResearchPaper) => p.id === id);
};
