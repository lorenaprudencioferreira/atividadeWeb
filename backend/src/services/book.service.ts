import * as bookRepository from '../repositories/book.repository';
import { Book, BookFilters, CreateBookDTO } from '../types/book';

export async function listBooks(filters: BookFilters): Promise<Book[]> {
  return bookRepository.findAll(filters);
}

export async function getBook(id: number): Promise<Book> {
  const book = await bookRepository.findById(id);
  if (!book) throw new Error('Livro não encontrado');
  return book;
}

export async function createBook(data: CreateBookDTO): Promise<Book> {
  return bookRepository.create(data);
}

export async function updateBook(id: number, data: CreateBookDTO): Promise<Book> {
  const book = await bookRepository.update(id, data);
  if (!book) throw new Error('Livro não encontrado');
  return book;
}

export async function deleteBook(id: number): Promise<void> {
  await bookRepository.remove(id);
}

export async function patchBook(id: number, data: Partial<CreateBookDTO>): Promise<Book> {
  const book = await bookRepository.patch(id, data);
  if (!book) throw new Error('Livro não encontrado');
  return book;
}