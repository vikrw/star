import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../services/cart-service';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout {
  private fb = inject(FormBuilder);
  cartService = inject(CartService);
  private router = inject(Router);

  checkoutForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    zip: ['', Validators.required],
    paymentMethod: ['card', Validators.required]
  });

  placeOrder() {
    if (this.checkoutForm.valid) {
      // Simulate API call
      console.log('Order Details:', this.checkoutForm.value);
      console.log('Items:', this.cartService.items());

      // Navigate to Payment Step
      this.router.navigate(['/payment']);
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}
