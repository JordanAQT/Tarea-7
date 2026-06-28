import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { CartService } from '../../services/cart.service';
import { SaleService } from '../../services/sale.service';
import { CartItem, Sale } from '../../models/bookstore.models';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule],
  template: `
    <h2>Tu Carrito</h2>

    <div *ngIf="items.length === 0" class="empty-cart">
      <p>El carrito está vacío.</p>
      <button mat-raised-button color="primary" routerLink="/">Ver Libros</button>
    </div>

    <div *ngIf="items.length > 0">
      <table mat-table [dataSource]="items" class="mat-elevation-z8">
        <ng-container matColumnDef="libro">
          <th mat-header-cell *matHeaderCellDef> Libro </th>
          <td mat-cell *matCellDef="let item"> {{item.book.title}} </td>
        </ng-container>

        <ng-container matColumnDef="precio">
          <th mat-header-cell *matHeaderCellDef> Precio </th>
          <td mat-cell *matCellDef="let item"> {{item.book.price | currency}} </td>
        </ng-container>

        <ng-container matColumnDef="cantidad">
          <th mat-header-cell *matHeaderCellDef> Cantidad </th>
          <td mat-cell *matCellDef="let item">
            <button mat-icon-button (click)="updateQuantity(item.book.id, item.quantity - 1)">
              <mat-icon>remove</mat-icon>
            </button>
            {{item.quantity}}
            <button mat-icon-button (click)="updateQuantity(item.book.id, item.quantity + 1)">
              <mat-icon>add</mat-icon>
            </button>
          </td>
        </ng-container>

        <ng-container matColumnDef="subtotal">
          <th mat-header-cell *matHeaderCellDef> Subtotal </th>
          <td mat-cell *matCellDef="let item"> {{item.book.price * item.quantity | currency}} </td>
        </ng-container>

        <ng-container matColumnDef="acciones">
          <th mat-header-cell *matHeaderCellDef> </th>
          <td mat-cell *matCellDef="let item">
            <button mat-icon-button color="warn" (click)="removeItem(item.book.id)">
              <mat-icon>delete</mat-icon>
            </button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>

      <div class="totals">
        <p>Subtotal: {{subtotal | currency}}</p>
        <p>IVA (15%): {{tax | currency}}</p>
        <h3>Total: {{total | currency}}</h3>
      </div>

      <mat-card class="checkout-form">
        <mat-card-header>
          <mat-card-title>Finalizar Compra</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="checkoutForm">
            <mat-form-field appearance="outline">
              <mat-label>Nombre del cliente</mat-label>
              <input matInput formControlName="name">
              <mat-error *ngIf="checkoutForm.get('name')?.invalid">El nombre es requerido</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Correo electrónico</mat-label>
              <input matInput formControlName="email" type="email">
              <mat-error *ngIf="checkoutForm.get('email')?.invalid">Email no válido</mat-error>
            </mat-form-field>
          </form>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="accent" [disabled]="checkoutForm.invalid" (click)="checkout()">
            Confirmar Compra
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    table {
      width: 100%;
      margin-bottom: 20px;
    }
    .totals {
      text-align: right;
      margin-bottom: 20px;
    }
    .checkout-form {
      max-width: 500px;
      margin-top: 30px;
    }
    .checkout-form mat-form-field {
      width: 100%;
      margin-bottom: 10px;
    }
    .empty-cart {
      text-align: center;
      padding: 50px;
    }
  `]
})
export class CarritoComponent {
  items: CartItem[] = [];
  displayedColumns: string[] = ['libro', 'precio', 'cantidad', 'subtotal', 'acciones'];
  checkoutForm: FormGroup;

  constructor(
    private cartService: CartService,
    private saleService: SaleService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.cartService.cart$.subscribe(items => this.items = items);
    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get subtotal() { return this.cartService.getSubtotal(); }
  get tax() { return this.cartService.getTax(); }
  get total() { return this.cartService.getTotal(); }

  updateQuantity(id: number, qty: number) {
    this.cartService.updateQuantity(id, qty);
  }

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
  }

  checkout() {
    if (this.checkoutForm.valid) {
      const sale: Sale = {
        customerName: this.checkoutForm.value.name,
        customerEmail: this.checkoutForm.value.email,
        subtotal: this.subtotal,
        tax: this.tax,
        total: this.total,
        saleDetails: this.items.map(i => ({
          bookId: i.book.id,
          quantity: i.quantity,
          unitPrice: i.book.price,
          subtotal: i.book.price * i.quantity
        }))
      };

      this.saleService.createSale(sale).subscribe({
        next: (result) => {
          this.saleService.setCurrentSale(result);
          this.cartService.clearCart();
          this.router.navigate(['/factura']);
        },
        error: (err) => {
          console.error('Error al realizar la compra', err);
          alert('Hubo un error al procesar su compra. Por favor, intente de nuevo.');
        }
      });
    }
  }
}
