import { Product } from './../product';
import { Component, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [ProductCard, MatIcon],
  selector: 'app-products-grid',
  styleUrl: './products-grid.scss',
  templateUrl: './products-grid.html',
})
export class ProductsGrid {
  protected readonly products = signal<Product[]>([
    {
      id: 1,
      name: "Premium Wireless Headphones",
      description: "High-quality wireless headphones",
      price: 199.99,
      originalPrice: 249.99
    },
    {
      id: 2,
      name: "Smart fitness watch",
      description: "Smart fitness watch description",
      price: 299.99,
    },
    {
      id: 3,
      name: "Portable bluetooth speaker",
      description: "Portable bluetooth speaker description",
      price: 79.99,
      originalPrice: 99.99
    }
  ]);

}
