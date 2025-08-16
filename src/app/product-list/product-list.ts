import { Component, computed } from '@angular/core';
import { inventoryData } from '../data/inventory.data';
import { Sucursal } from '../models/sucursal.model';
import { Product } from '../models/product.model';
import { Stock } from '../models/stock.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  templateUrl: './product-list.html'
})
export class ProductListComponent {
  company = inventoryData.company;
  sucursales: Sucursal[] = this.company.sucursales;
  stock: Stock[] = inventoryData.stock;

  productos = computed<Product[]>(() => {
    const map = new Map<number, Product>();
    for (const s of this.stock) if (!map.has(s.producto.id)) map.set(s.producto.id, s.producto);
    return Array.from(map.values());
  });


  qty(productId: number, sucursalId: string): number {
    const row = this.stock.find(s => s.producto.id === productId && s.sucursalId === sucursalId);
    return row ? row.cantidad : 0;
  }

  totalProducto(productId: number): number {
    return this.sucursales.reduce((acc, suc) => acc + this.qty(productId, suc.id), 0);
  }

  totalGeneral(): number {
    return this.productos().reduce((acc, p) => acc + this.totalProducto(p.id), 0);
  }
}
