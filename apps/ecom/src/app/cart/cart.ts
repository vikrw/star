import { Component, effect, ElementRef, inject, viewChild } from '@angular/core';
import { CartService } from '../services/cart-service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart {
  cartService = inject(CartService);

}
