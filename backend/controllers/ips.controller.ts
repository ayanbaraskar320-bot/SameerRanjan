import ipsData from '../data/ips.json' with { type: 'json' };
import type { PatentIP } from '../models/index.ts';

export const getIPs = (query?: { category?: string; status?: string; search?: string }) => {
  let ips = [...(ipsData as PatentIP[])];

  if (query?.category && query.category !== 'All') {
    ips = ips.filter((ip: PatentIP) => ip.category.toLowerCase() === query.category?.toLowerCase());
  }

  if (query?.status && query.status !== 'All') {
    ips = ips.filter((ip: PatentIP) => ip.status.toLowerCase() === query.status?.toLowerCase());
  }

  if (query?.search) {
    const s = query.search.toLowerCase();
    ips = ips.filter((ip: PatentIP) =>
      ip.title.toLowerCase().includes(s) ||
      ip.patentNumber.toLowerCase().includes(s) ||
      ip.abstract.toLowerCase().includes(s) ||
      ip.technologies.some((t: string) => t.toLowerCase().includes(s))
    );
  }

  return ips;
};

export const getIPById = (id: string) => {
  return (ipsData as PatentIP[]).find((ip: PatentIP) => ip.id === id);
};
