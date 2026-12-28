import { Product } from './../product';
import { Component, computed, inject, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { MatIcon } from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import { CartService } from '../../cart/cart-service';

@Component({
  imports: [ProductCard, MatIcon, FormsModule, MatInputModule, MatFormFieldModule],
  selector: 'app-products-grid',
  styleUrl: './products-grid.scss',
  templateUrl: './products-grid.html',
})
export class ProductsGrid {
  protected readonly searchTerm = signal("");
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

  private readonly cartService = inject(CartService);

  protected readonly filteredProducts = computed(() => {
    const term = this.searchTerm().toLocaleLowerCase().trim()
    if (!term) return this.products();

    return this.products().filter((product) =>
      product.name.toLocaleLowerCase().includes(term) ||
      product.description.toLocaleLowerCase().includes(term)
    );
  });

  protected clearSearch() {
    this.searchTerm.set("");
  }

  protected onAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  // protected trimSearch() {
  //   this.searchTerm.update((value) => value.trim());
  // }

}
