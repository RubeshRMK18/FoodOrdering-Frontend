import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private apiUrl = 'https://localhost:7255/api/cart';

  constructor(private http: HttpClient) {}

  // ✅ GET
  getCart() {
    return this.http.get<any[]>(this.apiUrl);
  }

  // ✅ POST
  addItem(item: any) {
    return this.http.post(this.apiUrl, item);
  }
}