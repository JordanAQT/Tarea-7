import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sale } from '../models/bookstore.models';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private apiUrl = 'http://localhost:5280/api/sales';

  private currentSale: Sale | null = null;

  constructor(private http: HttpClient) { }

  createSale(sale: Sale): Observable<Sale> {
    return this.http.post<Sale>(this.apiUrl, sale);
  }

  setCurrentSale(sale: Sale) {
    this.currentSale = sale;
  }

  getCurrentSale() {
    return this.currentSale;
  }
}
