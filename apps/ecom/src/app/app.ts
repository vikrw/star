import { Component, signal, computed, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StarRating } from "./star-rating/star-rating";
import { Router, RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Notification } from "./components/notification/notification";
import { SearchService } from './services/search.service';
import { Cart } from './cart/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Notification, Cart],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('star');
  searchService = inject(SearchService);

  constructor(
    public router: Router
  ) {
    console.log(this.router);
  }

  get isProductsPage() {
    return this.router.url === '/products';
  }

  onSearchChange(event: any) {
    this.searchService.setSearchTerm(event.target.value);
  }
}
