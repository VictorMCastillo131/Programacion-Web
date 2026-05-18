import pool from '../utils/db';
import { Contact } from '../types';

export const createContact = async (userId: string, name: string, phone: string): Promise<Contact> => {
  const query = `
    INSERT INTO contacts (user_id, name, phone)
    VALUES ($1, $2, $3)
    RETURNING id, user_id, name, phone, created_at
  `;
  const { rows } = await pool.query(query, [userId, name, phone]);
  return rows[0];
};

export const getContactsByUser = async (userId: string): Promise<Contact[]> => {
  const query = `SELECT * FROM contacts WHERE user_id = $1 ORDER BY created_at DESC`;
  const { rows } = await pool.query(query, [userId]);
  return rows;
};

export const updateContact = async (id: string, userId: string, name: string, phone: string): Promise<Contact | null> => {
  const query = `
    UPDATE contacts SET name = $1, phone = $2
    WHERE id = $3 AND user_id = $4
    RETURNING *
  `;
  const { rows } = await pool.query(query, [name, phone, id, userId]);
  return rows[0] || null;
};

export const deleteContact = async (id: string, userId: string): Promise<boolean> => {
  const query = `DELETE FROM contacts WHERE id = $1 AND user_id = $2`;
  const { rowCount } = await pool.query(query, [id, userId]);
  return rowCount !== null && rowCount > 0;
};