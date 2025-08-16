import { Component } from '@angular/core';
import { CompanyInfo } from './company-info/company-info';
import { ProductListComponent } from './product-list/product-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CompanyInfo, ProductListComponent],
  template: `
    <h1>Fashion Trends - Sistema de Inventario</h1>
    <app-company-info></app-company-info>
    <hr>
    <app-product-list></app-product-list>
  `
})
export class AppComponent { }
