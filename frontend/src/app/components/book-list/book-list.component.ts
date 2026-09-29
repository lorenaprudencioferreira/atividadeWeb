import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-list.component.html'
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  searchTitle = '';
  filterStatus = 'all'; 

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const filters: { title?: string; available?: boolean } = {};
    
    if (this.searchTitle) {
      filters.title = this.searchTitle;
    }
    
    if (this.filterStatus === 'true') {
      filters.available = true;
    } else if (this.filterStatus === 'false') {
      filters.available = false;
    }

    this.bookService.list(filters).subscribe(books => {
      this.books = books;
    });
  }

  toggleAvailability(book: Book): void {
    if (!book.id) return;
    const newStatus = !book.available;
    this.bookService.patch(book.id, { available: newStatus }).subscribe(() => {
      book.available = newStatus;
    });
  }

  remove(id: number): void {
    this.bookService.delete(id).subscribe(() => this.load());
  }
}