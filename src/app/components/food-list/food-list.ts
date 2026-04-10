import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FoodResponseDto } from '../../../Models/Food';
import { FoodService } from '../../../Services/food-service';
import { FoodCard } from './food-card/food-card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-food-list',
  imports: [FoodCard,FormsModule],
  templateUrl: './food-list.html',
  styleUrl: './food-list.css',
})
export class FoodList implements OnInit{
    private foodService = inject(FoodService);
 
  foods: FoodResponseDto[] = [];
  filteredFoods: FoodResponseDto[] = [];
  categories: string[] = [];
  selectedCategory: string = 'All';
  searchQuery: string = '';
  loading: boolean = false;
  error: string = '';

  ngOnInit() {
    this.loading = true;
    this.foodService.getAll().subscribe({
      next: (data) => {
        this.foods = data;
        this.filteredFoods = data;
        const cats = [...new Set(data.map(f => f.category))];
        this.categories = ['All', ...cats];
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load food items. Please try again.';
        this.loading = false;
      }
    });
  }

  onCategoryChange(cat: string) {
    this.selectedCategory = cat;
    this.applyFilter();
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.applyFilter();
  }

  applyFilter() {
    this.filteredFoods = this.foods.filter(f => {
      const matchesCategory =
        this.selectedCategory === 'All' || f.category === this.selectedCategory;
      const matchesSearch =
        f.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  onAddToCart(food: FoodResponseDto) {
    console.log('Add to cart:', food);
    // CartService.addItem(food) — plug in Sudhaarshan's service here
  }

}
