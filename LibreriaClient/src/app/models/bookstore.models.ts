export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string;
  description: string;
}

export interface Sale {
  id?: number;
  invoiceNumber?: string;
  date?: Date;
  customerName: string;
  customerEmail: string;
  subtotal: number;
  tax: number;
  total: number;
  saleDetails: SaleDetail[];
}

export interface SaleDetail {
  id?: number;
  saleId?: number;
  bookId: number;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  book?: Book;
}

export interface CartItem {
  book: Book;
  quantity: number;
}
