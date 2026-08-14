import http from 'node:http';
import { handleApiRequest } from './routes/api.routes.ts';

const PORT = process.env.BACKEND_PORT ? parseInt(process.env.BACKEND_PORT) : 4000;

export const server = http.createServer(async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const query: Record<string, string> = {};
  url.searchParams.forEach((value, key) => {
    query[key] = value;
  });

  let body: any = null;
  if (req.method === 'POST' || req.method === 'PUT') {
    try {
      const buffers: Buffer[] = [];
      for await (const chunk of req) {
        buffers.push(chunk);
      }
      const data = Buffer.concat(buffers).toString();
      if (data) {
        body = JSON.parse(data);
      }
    } catch {
      body = null;
    }
  }

  if (pathname.startsWith('/api')) {
    const response = handleApiRequest(pathname, {
      method: req.method || 'GET',
      query,
      body,
    });

    res.setHeader('Content-Type', 'application/json');
    res.writeHead(response.status);
    res.end(JSON.stringify(response));
    return;
  }

  // Root health ping
  res.setHeader('Content-Type', 'application/json');
  res.writeHead(200);
  res.end(JSON.stringify({
    name: "Sameer Ranjan - Mentor Personal Website Backend API",
    status: "online",
    endpoints: [
      "/api/profile",
      "/api/books",
      "/api/media",
      "/api/ips",
      "/api/research",
      "/api/firms",
      "/api/contact"
    ]
  }));
});

if (process.env.NODE_ENV !== 'test' && !process.env.VITE) {
  server.listen(PORT, () => {
    console.log(`[Backend API] Server is running on http://localhost:${PORT}`);
  });
}
