import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MealApiService } from '../meal-api.service';
import { FavouritesService } from '../favourites.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-meal-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './meal-detail.html',
  styleUrl: './meal-detail.css'
})
export class MealDetail implements OnInit {
  meal: any = null;
  ingredients: { name: string; measure: string }[] = [];
  youtubeUrl: SafeResourceUrl | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private api: MealApiService,
    private sanitizer: DomSanitizer,
    protected favService: FavouritesService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getMealDetail(id).subscribe((data: any) => {
        this.meal = data.meals?.[0] || null;
        if (this.meal) {
          this.extractIngredients();
          if (this.meal.strYoutube) {
            const videoId = this.meal.strYoutube.split('v=')[1]?.split('&')[0];
            if (videoId) {
              this.youtubeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
                `https://www.youtube.com/embed/${videoId}`
              );
            }
          }
        }
        this.loading = false;
      });
    }
  }

  extractIngredients() {
    this.ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const name = this.meal[`strIngredient${i}`];
      const measure = this.meal[`strMeasure${i}`];
      if (name && name.trim()) {
        this.ingredients.push({ name: name.trim(), measure: measure?.trim() || '' });
      }
    }
  }

  isFav(): boolean {
    return this.favService.isFavourite(this.meal?.idMeal);
  }

  toggleFav(): void {
    if (this.meal) this.favService.toggleFavourite(this.meal);
  }

  getIngredientImg(name: string): string {
    return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(name)}-small.png`;
  }
}
