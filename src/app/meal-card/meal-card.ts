import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavouritesService } from '../favourites.service';

@Component({
  selector: 'app-meal-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './meal-card.html',
  styleUrl: './meal-card.css'
})
export class MealCard {
  @Input() meal: any;

  constructor(protected favService: FavouritesService) {}

  isFav(): boolean {
    return this.favService.isFavourite(this.meal?.idMeal);
  }

  toggleFav(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.favService.toggleFavourite(this.meal);
  }
}
