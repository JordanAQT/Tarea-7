import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LibroListComponent } from './components/libro-list/libro-list';
import { CarritoComponent } from './components/carrito/carrito';
import { FacturaComponent } from './components/factura/factura';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: '', component: LibroListComponent },
      { path: 'carrito', component: CarritoComponent },
      { path: 'factura', component: FacturaComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
