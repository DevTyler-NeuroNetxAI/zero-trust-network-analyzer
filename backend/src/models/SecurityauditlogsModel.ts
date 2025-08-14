// PostgreSQL model for Security Audit Logs
import { Pool } from 'pg';
import pool from '../config/database';

export interface Securityauditlogs {
  id: string;
  name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

export class SecurityauditlogsModel {
  static async findAll(): Promise<Securityauditlogs[]> {
    const result = await pool.query('SELECT * FROM security audit logss ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id: string): Promise<Securityauditlogs | null> {
    const result = await pool.query('SELECT * FROM security audit logss WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async create(data: Partial<Securityauditlogs>): Promise<Securityauditlogs> {
    const result = await pool.query(
      'INSERT INTO security audit logss (name, description) VALUES ($1, $2) RETURNING *',
      [data.name, data.description]
    );
    return result.rows[0];
  }

  static async update(id: string, data: Partial<Securityauditlogs>): Promise<Securityauditlogs> {
    const result = await pool.query(
      'UPDATE security audit logss SET name = $1, description = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [data.name, data.description, id]
    );
    return result.rows[0];
  }

  static async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM security audit logss WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}
