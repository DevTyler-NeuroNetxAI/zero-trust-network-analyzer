// PostgreSQL model for Incident Response
import { Pool } from 'pg';
import pool from '../config/database';

export interface Incidentresponse {
  id: string;
  name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

export class IncidentresponseModel {
  static async findAll(): Promise<Incidentresponse[]> {
    const result = await pool.query('SELECT * FROM incident responses ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id: string): Promise<Incidentresponse | null> {
    const result = await pool.query('SELECT * FROM incident responses WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async create(data: Partial<Incidentresponse>): Promise<Incidentresponse> {
    const result = await pool.query(
      'INSERT INTO incident responses (name, description) VALUES ($1, $2) RETURNING *',
      [data.name, data.description]
    );
    return result.rows[0];
  }

  static async update(id: string, data: Partial<Incidentresponse>): Promise<Incidentresponse> {
    const result = await pool.query(
      'UPDATE incident responses SET name = $1, description = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [data.name, data.description, id]
    );
    return result.rows[0];
  }

  static async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM incident responses WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}
