import { Component, inject, contentChild, ElementRef, effect, Input } from '@angular/core';
import { CartService } from '../services/cart-service';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { Tooltip } from '../tooltip';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Tooltip],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  cartService = inject(CartService);
  private searchField = contentChild<ElementRef<HTMLInputElement>>('searchField');
  
  @Input() showSearch = false;

  constructor() {
    effect(() => {
      this.searchField()?.nativeElement.focus();
    })
  }
}
