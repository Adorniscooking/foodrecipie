import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Meals } from './meals/meals';
import { MealDetail } from './meal-detail/meal-detail';
import { Favourites } from './favourites/favourites';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'meals', component: Meals },
  { path: 'meal/:id', component: MealDetail },
  { path: 'favourites', component: Favourites },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
