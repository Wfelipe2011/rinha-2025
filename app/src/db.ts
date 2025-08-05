// src/db.ts
import { Database } from 'bun:sqlite';

const db = new Database('data/data.sqlite');

db.run(`
  CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    amount REAL NOT NULL,
    processor TEXT NOT NULL CHECK (processor IN ('default', 'fallback')),
    timestamp TEXT NOT NULL
  )
`);

export default db;
