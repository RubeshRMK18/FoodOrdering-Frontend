import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../Services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];

  newItem = {
    name: '',
    price: 0,
    quantity: 1,
    isAvailable: true
  };

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.getCart();
  }

  // ✅ GET
  getCart() {
    this.cartService.getCart().subscribe(res => {
      this.cartItems = res;
    });
  }

  // ✅ POST
  addItem() {
    this.cartService.addItem(this.newItem).subscribe(() => {
      this.getCart();

      this.newItem = {
        name: '',
        price: 0,
        quantity: 1,
        isAvailable: true
      };
    });
  }
}