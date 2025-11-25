import { Component, EventEmitter, Input, signal } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.scss'
})
export class StarRating {
  @Input({ required: true }) stars = 5;
  @Input() readonly = false;
  @Input() ratingChange = new EventEmitter<number>();
  readonly rating = signal(0);
  readonly hovered = signal<number | null>(null);
  starsArr = Array.from({ length: this.stars }); // For a 5-star rating

  setRating = (value: number) => this.rating.set(value);
  setHover = (value: number | null) => this.hovered.set(value);


}
