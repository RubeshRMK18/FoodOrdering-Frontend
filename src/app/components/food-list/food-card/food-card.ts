import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FoodResponseDto } from '../../../../Models/Food';

@Component({
  selector: 'app-food-card',
  imports: [],
  templateUrl: './food-card.html',
  styleUrl: './food-card.css',
})
export class FoodCard {
   @Input() food!: FoodResponseDto;
  @Output() addToCart = new EventEmitter<FoodResponseDto>();

  onAddToCart() {
    this.addToCart.emit(this.food);
  }

}
