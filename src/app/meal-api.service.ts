import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

const BASE = 'https://www.themealdb.com/api/json/v1/1';

@Injectable({ providedIn: 'root' })
export class MealApiService {
  constructor(private http: HttpClient) {}

  getCategories() {
    return this.http.get<any>(`${BASE}/categories.php`);
  }

  getMealsByCategory(category: string) {
    return this.http.get<any>(`${BASE}/filter.php?c=${encodeURIComponent(category)}`);
  }

  getMealDetail(id: string) {
    return this.http.get<any>(`${BASE}/lookup.php?i=${id}`);
  }

  searchMeals(query: string) {
    return this.http.get<any>(`${BASE}/search.php?s=${encodeURIComponent(query)}`);
  }

  getRandomMeal() {
    return this.http.get<any>(`${BASE}/random.php`);
  }
}
