const API_URL = 'https://www.googleapis.com/books/v1/volumes';

export const getBooks = async (query, startIndex = 0, signal) => {
  const params = new URLSearchParams({
    q: query,
    printType: 'books',
    startIndex: String(startIndex),
    maxResults: '6',
    langRestrict: 'en',
  });

  if (process.env.GOOGLE_BOOKS_API_KEY) {
    params.set('key', process.env.GOOGLE_BOOKS_API_KEY);
  }

  const response = await fetch(`${API_URL}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error(`Google Books API: ${response.status} ${response.statusText}`);
  }

  return response.json();
};
