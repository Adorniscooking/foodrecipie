import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavouritesService {
  private _favourites = signal<any[]>([]);

  favourites = this._favourites.asReadonly();

  getCount = computed(() => this._favourites().length);

  isFavourite(id: string): boolean {
    return this._favourites().some(m => m.idMeal === id);
  }

  addFavourite(meal: any): void {
    if (!this.isFavourite(meal.idMeal)) {
      this._favourites.set([...this._favourites(), meal]);
    }
  }

  removeFavourite(id: string): void {
    this._favourites.set(this._favourites().filter(m => m.idMeal !== id));
  }

  toggleFavourite(meal: any): void {
    if (this.isFavourite(meal.idMeal)) {
      this.removeFavourite(meal.idMeal);
    } else {
      this.addFavourite(meal);
    }
  }

  clearFavourites(): void {
    this._favourites.set([]);
  }
}
