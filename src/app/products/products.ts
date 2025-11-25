import { Component, inject, OnInit, computed } from '@angular/core';

import { Products as ProductService } from '../services/products.service';    
import { CommonModule } from '@angular/common';

import { Product } from '../modals/product.modal';
import { CartService } from '../services/cart-service';
import { NotificationService } from '../services/notification.service';
import { SearchService } from '../services/search.service';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private notificationService = inject(NotificationService);
  private searchService = inject(SearchService);
  
  products: any;

  ngOnInit() {
    this.products = this.productService.products;
  }

  // Computed signal for filtered products based on search
  filteredProducts = computed(() => {
    if (!this.products?.value()) return [];
    
    const searchTerm = this.searchService.searchTerm().toLowerCase().trim();
    
    if (!searchTerm) {
      return this.products.value();
    }
    
    return this.products.value().filter((product: Product) =>
      product.name.toLowerCase().includes(searchTerm)
    );
  });

  addToCart(product: Product) {
    try {
      console.log('Adding product to cart:', product);
      this.cartService.addToCart(product);
      this.notificationService.showSuccess(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Error adding product to cart:', error);
      this.notificationService.showError('Failed to add product to cart. Please try again.');
    }
  }

}
