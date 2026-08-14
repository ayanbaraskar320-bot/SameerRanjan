import firmsData from '../data/firms.json' with { type: 'json' };
import type { Firm } from '../models/index.ts';

export const getFirms = (query?: { type?: string; search?: string }) => {
  let firms = [...(firmsData as Firm[])];

  if (query?.type && query.type !== 'All') {
    firms = firms.filter((f: Firm) => f.type.toLowerCase() === query.type?.toLowerCase());
  }

  if (query?.search) {
    const s = query.search.toLowerCase();
    firms = firms.filter((f: Firm) =>
      f.name.toLowerCase().includes(s) ||
      f.role.toLowerCase().includes(s) ||
      f.overview.toLowerCase().includes(s) ||
      f.category.toLowerCase().includes(s)
    );
  }

  return firms;
};

export const getFirmById = (id: string) => {
  return (firmsData as Firm[]).find((f: Firm) => f.id === id);
};
