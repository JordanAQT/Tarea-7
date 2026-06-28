import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';
import { Book } from '../../models/bookstore.models';

@Component({
  selector: 'app-libro-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule],
  template: `
    <div class="search-bar">
      <mat-form-field appearance="outline">
        <mat-label>Buscar libros por título</mat-label>
        <input matInput [(ngModel)]="searchText" (input)="filterBooks()" placeholder="Ej: Quijote">
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>
    </div>

    <div class="book-grid">
      <mat-card *ngFor="let book of filteredBooks" class="book-card">
        <img mat-card-image [src]="book.imageUrl" [alt]="book.title">
        <mat-card-header>
          <mat-card-title>{{book.title}}</mat-card-title>
          <mat-card-subtitle>{{book.author}}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p class="category">{{book.category}}</p>
          <p class="price">{{book.price | currency}}</p>
          <p class="stock" [class.low-stock]="book.stock < 5">Stock: {{book.stock}}</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" [disabled]="book.stock <= 0" (click)="addToCart(book)">
            Agregar al carrito
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .search-bar {
      margin-bottom: 20px;
      width: 100%;
    }
    .search-bar mat-form-field {
      width: 100%;
    }
    .book-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
    }
    .book-card {
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .book-card img {
      height: 300px;
      object-fit: cover;
    }
    .price {
      font-size: 1.2em;
      font-weight: bold;
      color: #3f51b5;
    }
    .category {
      font-style: italic;
    }
    .low-stock {
      color: red;
      font-weight: bold;
    }
    mat-card-actions {
      margin-top: auto;
      padding: 16px;
    }
  `]
})
export class LibroListComponent implements OnInit {
  books: Book[] = [];
  filteredBooks: Book[] = [];
  searchText: string = '';

  constructor(private bookService: BookService, private cartService: CartService) {}

  ngOnInit(): void {
    this.bookService.getBooks().subscribe(data => {
      this.books = data;
      this.filteredBooks = data;
    });
  }

  filterBooks() {
    this.filteredBooks = this.books.filter(b => 
      b.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  addToCart(book: Book) {
    this.cartService.addToCart(book);
  }
}
