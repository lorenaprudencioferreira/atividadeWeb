import { Request, Response } from 'express';
import * as bookService from '../services/book.service';

export async function index(req: Request, res: Response): Promise<void> {
  const { title, available } = req.query;
  const filters: { title?: string; available?: boolean } = {};

  if (title) filters.title = String(title);
  if (available !== undefined) filters.available = available === 'true';

  const books = await bookService.listBooks(filters);
  res.json(books);
}

export async function show(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const book = await bookService.getBook(id);
  res.json(book);
}

export async function store(req: Request, res: Response): Promise<void> {
  const book = await bookService.createBook(req.body);
  res.status(201).json(book);
}

export async function update(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const book = await bookService.updateBook(id, req.body);
  res.json(book);
}

export async function destroy(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  await bookService.deleteBook(id);
  res.status(204).send();
}

export async function patch(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const book = await bookService.patchBook(id, req.body);
  res.json(book);
}