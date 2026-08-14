import booksData from '../data/books.json' with { type: 'json' };
import type { Book } from '../models/index.ts';

export const getBooks = (query?: { category?: string; search?: string }) => {
  let books = [...(booksData as Book[])];

  if (query?.category && query.category !== 'All') {
    books = books.filter((b: Book) => b.category.toLowerCase() === query.category?.toLowerCase());
  }

  if (query?.search) {
    const s = query.search.toLowerCase();
    books = books.filter((b: Book) =>
      b.title.toLowerCase().includes(s) ||
      b.subtitle.toLowerCase().includes(s) ||
      b.description.toLowerCase().includes(s)
    );
  }

  return books;
};

export const getBookById = (id: string) => {
  return (booksData as Book[]).find((b: Book) => b.id === id);
};
