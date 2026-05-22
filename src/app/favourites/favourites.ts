import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavouritesService } from '../favourites.service';
import { MealCard } from '../meal-card/meal-card';

@Component({
  selector: 'app-favourites',
  standalone: true,
  imports: [RouterLink, MealCard],
  templateUrl: './favourites.html',
  styleUrl: './favourites.css'
})
export class Favourites {
  favourites;
  getCount;

  constructor(private favService: FavouritesService) {
    this.favourites = this.favService.favourites;
    this.getCount = this.favService.getCount;
  }

  clearAll(): void {
    this.favService.clearFavourites();
  }
}
