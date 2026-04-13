import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FoodList } from "./components/food-list/food-list";
import { CartComponent } from './components/cart/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FoodList, CartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('fos');
}
