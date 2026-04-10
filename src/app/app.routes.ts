import { Routes } from '@angular/router';
import { FoodList } from './components/food-list/food-list';

export const routes: Routes = [

     { path: '', redirectTo: 'foods', pathMatch: 'full' },
  { path: 'foods', component: FoodList }
];
