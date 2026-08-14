import { getBooks, getBookById } from '../controllers/books.controller.ts';

export const handleBooksRoute = (req: { method: string; query?: Record<string, string>; params?: { id?: string } }) => {
  if (req.method === 'GET') {
    if (req.params?.id) {
      const book = getBookById(req.params.id);
      return book ? { status: 200, data: book } : { status: 404, error: 'Book not found' };
    }
    const books = getBooks(req.query);
    return { status: 200, count: books.length, data: books };
  }
  return { status: 405, error: 'Method not allowed' };
};
