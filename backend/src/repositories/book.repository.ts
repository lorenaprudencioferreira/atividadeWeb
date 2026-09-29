import pool from '../config/database';
import { Book, BookFilters, CreateBookDTO } from '../types/book';

export async function findAll(filters: BookFilters = {}): Promise<Book[]> {
  let query = 'SELECT * FROM books WHERE 1=1';
  const values: unknown[] = [];

  if (filters.title) {
    values.push(`%${filters.title}%`);
    query += ` AND title ILIKE $${values.length}`;
  }

  if (filters.available !== undefined) {
    values.push(filters.available);
    query += ` AND available = $${values.length}`;
  }

  query += ' ORDER BY id';
  const result = await pool.query(query, values);
  return result.rows;
}

export async function findById(id: number): Promise<Book | null> {
  const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
  return result.rows[0] || null;
}

export async function create(data: CreateBookDTO): Promise<Book> {
  const { title, author, pages, available } = data;
  const result = await pool.query(
    'INSERT INTO books (title, author, pages, available) VALUES ($1, $2, $3, $4) RETURNING *',
    [title, author, pages, available ?? true]
  );
  return result.rows[0];
}

export async function update(id: number, data: CreateBookDTO): Promise<Book | null> {
  const { title, author, pages, available } = data;
  const result = await pool.query(
    'UPDATE books SET title = $1, author = $2, pages = $3, available = $4 WHERE id = $5 RETURNING *',
    [title, author, pages, available, id]
  );
  return result.rows[0] || null;
}

export async function remove(id: number): Promise<void> {
  await pool.query('DELETE FROM books WHERE id = $1', [id]);
}

export async function patch(id: number, data: Partial<CreateBookDTO>): Promise<Book | null> {
  const fields: string[] = [];
  const values: unknown[] = [];

  if (data.title !== undefined) {
    values.push(data.title);
    fields.push(`title = $${values.length}`);
  }
  if (data.author !== undefined) {
    values.push(data.author);
    fields.push(`author = $${values.length}`);
  }
  if (data.pages !== undefined) {
    values.push(data.pages);
    fields.push(`pages = $${values.length}`);
  }
  if (data.available !== undefined) {
    values.push(data.available);
    fields.push(`available = $${values.length}`);
  }

  if (fields.length === 0) return findById(id);

  values.push(id);
  const query = `UPDATE books SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING *`;
  const result = await pool.query(query, values);
  return result.rows[0] || null;
}