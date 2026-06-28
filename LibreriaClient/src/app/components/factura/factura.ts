import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { SaleService } from '../../services/sale.service';
import { Sale } from '../../models/bookstore.models';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-factura',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatTableModule],
  template: `
    <div class="invoice-container" *ngIf="sale">
      <mat-card>
        <mat-card-header>
          <mat-card-title>¡Compra Exitosa!</mat-card-title>
          <mat-card-subtitle>Número de Factura: {{sale.invoiceNumber}}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="invoice-details">
            <p><strong>Fecha:</strong> {{sale.date | date:'medium'}}</p>
            <p><strong>Cliente:</strong> {{sale.customerName}}</p>
            <p><strong>Email:</strong> {{sale.customerEmail}}</p>
          </div>

          <table mat-table [dataSource]="sale.saleDetails" class="mat-elevation-z2">
            <ng-container matColumnDef="libro">
              <th mat-header-cell *matHeaderCellDef> Libro </th>
              <td mat-cell *matCellDef="let detail"> {{detail.book?.title || 'Libro #' + detail.bookId}} </td>
            </ng-container>

            <ng-container matColumnDef="cantidad">
              <th mat-header-cell *matHeaderCellDef> Cantidad </th>
              <td mat-cell *matCellDef="let detail"> {{detail.quantity}} </td>
            </ng-container>

            <ng-container matColumnDef="precio">
              <th mat-header-cell *matHeaderCellDef> Precio </th>
              <td mat-cell *matCellDef="let detail"> {{detail.unitPrice | currency}} </td>
            </ng-container>

            <ng-container matColumnDef="subtotal">
              <th mat-header-cell *matHeaderCellDef> Subtotal </th>
              <td mat-cell *matCellDef="let detail"> {{detail.subtotal | currency}} </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <div class="invoice-totals">
            <p>Subtotal: {{sale.subtotal | currency}}</p>
            <p>IVA (15%): {{sale.tax | currency}}</p>
            <h3>Total: {{sale.total | currency}}</h3>
          </div>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="downloadPDF()">Descargar PDF</button>
          <button mat-button routerLink="/">Volver a la tienda</button>
        </mat-card-actions>
      </mat-card>
    </div>
    <div *ngIf="!sale" class="no-sale">
      <p>No se encontró información de la venta.</p>
      <button mat-raised-button color="primary" routerLink="/">Ir a la tienda</button>
    </div>
  `,
  styles: [`
    .invoice-container {
      max-width: 800px;
      margin: 20px auto;
    }
    .invoice-details {
      margin-bottom: 20px;
    }
    table {
      width: 100%;
      margin-bottom: 20px;
    }
    .invoice-totals {
      text-align: right;
    }
    .no-sale {
      text-align: center;
      padding: 50px;
    }
    mat-card-actions {
      justify-content: flex-end;
      padding: 16px;
    }
  `]
})
export class FacturaComponent implements OnInit {
  sale: Sale | null = null;
  displayedColumns: string[] = ['libro', 'cantidad', 'precio', 'subtotal'];

  constructor(private saleService: SaleService) {}

  ngOnInit(): void {
    this.sale = this.saleService.getCurrentSale();
  }

  downloadPDF() {
    if (!this.sale) return;

    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('LIBRERÍA ONLINE', 105, 15, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Factura N°: ${this.sale.invoiceNumber}`, 15, 30);
    doc.text(`Fecha: ${new Date(this.sale.date!).toLocaleString()}`, 15, 37);
    
    // Customer
    doc.text('CLIENTE:', 15, 50);
    doc.text(`Nombre: ${this.sale.customerName}`, 15, 57);
    doc.text(`Correo: ${this.sale.customerEmail}`, 15, 64);
    
    // Table
    const tableData = this.sale.saleDetails.map(d => [
      d.book?.title || `Libro #${d.bookId}`,
      d.quantity.toString(),
      `$${d.unitPrice.toFixed(2)}`,
      `$${d.subtotal.toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 75,
      head: [['Libro', 'Cantidad', 'Precio', 'Subtotal']],
      body: tableData,
      theme: 'grid'
    });

    // Totals
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.text(`Subtotal: $${this.sale.subtotal.toFixed(2)}`, 140, finalY);
    doc.text(`IVA (15%): $${this.sale.tax.toFixed(2)}`, 140, finalY + 7);
    doc.setFontSize(14);
    doc.text(`TOTAL: $${this.sale.total.toFixed(2)}`, 140, finalY + 16);
    
    // Footer
    doc.setFontSize(12);
    doc.text('Gracias por su compra.', 105, finalY + 30, { align: 'center' });
    
    doc.save(`Factura_${this.sale.invoiceNumber}.pdf`);
  }
}
