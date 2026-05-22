import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MealApiService } from '../meal-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  categories: any[] = [];
  mealOfDay: any = null;
  activeAccordion: number | null = null;

  faqItems = [
    {
      q: 'What is MealCraft?',
      a: 'MealCraft is a recipe discovery platform powered by TheMealDB, offering thousands of real recipes from cuisines around the world — completely free to explore.'
    },
    {
      q: 'How do I save a recipe?',
      a: 'Click the ❤️ heart button on any meal card or recipe page to add it to your Favourites. Your saved meals are accessible from the navbar at any time.'
    },
    {
      q: 'Can I search for specific meals?',
      a: 'Yes! Use the search bar in the navbar to find meals by name, or browse by category on the Meals page using the filter tabs.'
    },
    {
      q: 'Are the recipes free?',
      a: 'Absolutely. All recipes are sourced from TheMealDB\'s free API and are available at no cost for personal use.'
    },
    {
      q: 'Do you have video tutorials?',
      a: 'Many recipes include embedded YouTube video tutorials so you can follow along step by step right from the recipe detail page.'
    }
  ];

  constructor(private api: MealApiService) {}

  ngOnInit() {
    this.api.getCategories().subscribe((data: any) => {
      this.categories = (data.categories || []).slice(0, 9);
    });
    this.api.getRandomMeal().subscribe((data: any) => {
      this.mealOfDay = data.meals?.[0] || null;
    });
  }

  toggleAccordion(index: number) {
    this.activeAccordion = this.activeAccordion === index ? null : index;
  }
}
