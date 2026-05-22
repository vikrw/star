import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'products',
        pathMatch: 'full'
    },
    {
        path: 'products',
        loadComponent: () => import('./products/products').then(m => m.Products)
    },
    {
        path: 'home',
        loadComponent: () => import('./home/home').then(m => m.Home)
    },
    {
        path: 'inventory',
        loadComponent: () => import('./inventory/inventory').then(m => m.Inventory)
    },
    {
        path: 'cart',
        loadComponent: () => import('./cart/cart').then(m => m.Cart)
    },
    {
        path: 'checkout',
        loadComponent: () => import('./checkout/checkout').then(m => m.Checkout)
    },
    {
        path: 'payment',
        loadComponent: () => import('./payment/payment').then(m => m.Payment)
    }
];
