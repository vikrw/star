import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../services/cart-service';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

import { Modal } from '../../../../../packages/ui/src/index';

@Component({
    selector: 'app-payment',
    imports: [ReactiveFormsModule, CurrencyPipe, Modal],
    templateUrl: './payment.html'
})
export class Payment {
    private fb = inject(FormBuilder);
    cartService = inject(CartService);
    private router = inject(Router);

    isProcessing = signal(false);

    paymentForm = this.fb.group({
        cardNumber: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(19)]],
        expiry: ['', [Validators.required]],
        cvc: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(4)]]
    });

    processPayment() {
        if (this.paymentForm.valid) {
            this.isProcessing.set(true);

            // Simulate network delay
            setTimeout(() => {
                console.log('Payment Successful', this.paymentForm.value);
                this.cartService.clear();
                // alert('Payment Successful! Thank you for your order.');
                // this.Moda
                this.router.navigate(['/']);
                this.isProcessing.set(false);
            }, 2000);
        } else {
            this.paymentForm.markAllAsTouched();
        }
    }
}
