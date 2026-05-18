import pool from '../utils/db';
import { User } from '../types';

export const createUser = async (name: string, email: string, phone: string, hashedPassword: string): Promise<User> => {
  const query = `
    INSERT INTO users (name, email, phone, password_hash)
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, phone, created_at
  `;
  const { rows } = await pool.query(query, [name, email, phone, hashedPassword]);
  return rows[0];
};

export const findUserByEmail = async (email: string): Promise<User | null> => {
  const query = `SELECT * FROM users WHERE email = $1`;
  const { rows } = await pool.query(query, [email]);
  return rows[0] || null;
};