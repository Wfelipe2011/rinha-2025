// src/summary.ts
import db from './db';

export function handlePaymentsSummary(url: URL): Response {
  console.log('Recebendo requisição para resumo de pagamentos');

  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');

  console.log(`Parâmetros recebidos: from=${from}, to=${to}`);

  const summary = {
    default: { totalRequests: 0, totalAmount: 0 },
    fallback: { totalRequests: 0, totalAmount: 0 }
  };

  let query = `
    SELECT processor, COUNT(*) as totalRequests, SUM(amount) as totalAmount
    FROM payments
  `;
  const params: any[] = [];

  if (from && to) {
    query += ` WHERE timestamp BETWEEN ? AND ?`;
    params.push(from, to);
    console.log('Aplicando filtro de datas no SQL.');
  }

  query += ` GROUP BY processor`;

  console.log('Executando consulta no banco de dados...');
  const rows = db.query(query).all(...params) as any

  for (const row of rows) {
    const proc = row.processor as 'default' | 'fallback';
    console.log(`Processador encontrado: ${proc}, Total de requisições: ${row.totalRequests}, Valor total: ${row.totalAmount}`);
    summary[proc] = {
      totalRequests: row.totalRequests,
      totalAmount: row.totalAmount 
    };
  }

  console.log('Resumo gerado:', summary);

  return Response.json(summary);
}
