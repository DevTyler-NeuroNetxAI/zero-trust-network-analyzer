// PostgreSQL model for Threat Detection
import { Pool } from 'pg';
import pool from '../config/database';

export interface Threatdetection {
  id: string;
  name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

export class ThreatdetectionModel {
  static async findAll(): Promise<Threatdetection[]> {
    const result = await pool.query('SELECT * FROM threat detections ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id: string): Promise<Threatdetection | null> {
    const result = await pool.query('SELECT * FROM threat detections WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async create(data: Partial<Threatdetection>): Promise<Threatdetection> {
    const result = await pool.query(
      'INSERT INTO threat detections (name, description) VALUES ($1, $2) RETURNING *',
      [data.name, data.description]
    );
    return result.rows[0];
  }

  static async update(id: string, data: Partial<Threatdetection>): Promise<Threatdetection> {
    const result = await pool.query(
      'UPDATE threat detections SET name = $1, description = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [data.name, data.description, id]
    );
    return result.rows[0];
  }

  static async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM threat detections WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}
