/**
 * database.ts
 * Generated for: Zero-Trust Network Analyzer
 * Generated at: 2025-08-14T19:05:20.950Z
 * Auto Project Maker - Enterprise Code Generator
 */

import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

export const query = (text: string, params?: any[]) => pool.query(text, params);

export default pool;
