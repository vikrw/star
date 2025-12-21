import { Injectable, signal, computed, PLATFORM_ID, Inject, effect } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { CartItem } from '../modals/cart-item.modal';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private _items = signal<CartItem[]>(this.loadFromStorage());
  isCartOpen = signal(false);

  // Public readonly signals
  items = this._items.asReadonly();

  // Computed signals for better performance
  total = computed(() =>
    this._items().reduce((sum, item) => sum + (item.price * item.qty), 0)
  );

  itemCount = computed(() =>
    this._items().reduce((sum, item) => sum + item.qty, 0)
  );

  constructor() {
    // Auto-sync with localStorage when items change
    effect(() => {
      localStorage.setItem('cart', JSON.stringify(this._items()));
    });
  }

  addToCart(product: any) {
    this._items.update(items => {
      const exists = items.find(i => i.id === product.id);
      if (exists) {
        return items.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        return [...items, { ...product, qty: 1 }];
      }
    });
  }

  removeFromCart(prodId: string | number) {
    this._items.update(items => items.filter(i => i.id !== prodId));
  }

  clear() {
    this._items.set([]);
  }

  // Helper method for loading from storage
  private loadFromStorage(): CartItem[] {
    const data = localStorage.getItem('cart');
    return data ? JSON.parse(data) : [];
  }

  toggleCart() {
    this.isCartOpen.update(value => !value);
  }
}
