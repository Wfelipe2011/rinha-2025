// src/server.ts
import { handlePaymentsSummary } from './summary';

const server = Bun.serve({
  port: 9999,
  async fetch(req) {
    const url = new URL(req.url);

    if (req.method === 'GET' && url.pathname === '/payments-summary') {
      return handlePaymentsSummary(url);
    }

    return new Response('Not Found', { status: 404 });
  }
});

console.log(`🚀 Server running at http://localhost:${server.port}`);
