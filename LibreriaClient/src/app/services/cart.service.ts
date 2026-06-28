import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Book, CartItem } from '../models/bookstore.models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  cart$ = this.cartSubject.asObservable();

  addToCart(book: Book) {
    const existingItem = this.items.find(i => i.book.id === book.id);
    if (existingItem) {
      if (existingItem.quantity < book.stock) {
        existingItem.quantity++;
      }
    } else {
      this.items.push({ book, quantity: 1 });
    }
    this.cartSubject.next([...this.items]);
  }

  updateQuantity(bookId: number, quantity: number) {
    const item = this.items.find(i => i.book.id === bookId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(bookId);
      } else if (quantity <= item.book.stock) {
        item.quantity = quantity;
        this.cartSubject.next([...this.items]);
      }
    }
  }

  removeFromCart(bookId: number) {
    this.items = this.items.filter(i => i.book.id !== bookId);
    this.cartSubject.next([...this.items]);
  }

  clearCart() {
    this.items = [];
    this.cartSubject.next([]);
  }

  getSubtotal() {
    return this.items.reduce((acc, item) => acc + (item.book.price * item.quantity), 0);
  }

  getTax() {
    return this.getSubtotal() * 0.15;
  }

  getTotal() {
    return this.getSubtotal() + this.getTax();
  }

  getItems() {
    return this.items;
  }
}
