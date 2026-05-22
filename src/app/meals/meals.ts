import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MealApiService } from '../meal-api.service';
import { MealCard } from '../meal-card/meal-card';

@Component({
  selector: 'app-meals',
  standalone: true,
  imports: [MealCard],
  templateUrl: './meals.html',
  styleUrl: './meals.css'
})
export class Meals implements OnInit {
  categories: any[] = [];
  meals: any[] = [];
  activeCategory = 'Beef';
  loading = false;
  searchQuery = '';
  isSearchMode = false;

  constructor(private api: MealApiService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.api.getCategories().subscribe((data: any) => {
      this.categories = data.categories || [];
    });

    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery = params['q'];
        this.isSearchMode = true;
        this.doSearch(params['q']);
      } else if (params['category']) {
        this.isSearchMode = false;
        this.loadByCategory(params['category']);
      } else {
        this.isSearchMode = false;
        this.loadByCategory(this.activeCategory);
      }
    });
  }

  loadByCategory(category: string) {
    this.activeCategory = category;
    this.loading = true;
    this.api.getMealsByCategory(category).subscribe((data: any) => {
      this.meals = data.meals || [];
      this.loading = false;
    });
  }

  doSearch(query: string) {
    this.loading = true;
    this.api.searchMeals(query).subscribe((data: any) => {
      this.meals = data.meals || [];
      this.loading = false;
    });
  }

  clearSearch() {
    this.isSearchMode = false;
    this.searchQuery = '';
    this.loadByCategory(this.activeCategory);
  }
}
