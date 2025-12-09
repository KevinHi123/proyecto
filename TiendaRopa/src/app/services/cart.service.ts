import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './product.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: Product[] = [];

  constructor(private http: HttpClient) {
    const storedItems = typeof window !== 'undefined' && window.localStorage
      ? localStorage.getItem('cart')
      : null;

    if (storedItems) {
      this.cart = JSON.parse(storedItems);
    }
  }

  getItems() {
    return this.cart;
  }

  addItem(product: Product) {
    this.cart.push(product);
    this.save();
  }

  clearCart() {
    this.cart = [];
    this.save();
  }

  getTotal() {
    return this.cart.reduce((total, item) => total + item.price, 0);
  }

  removeItem(index: number) {
    this.cart.splice(index, 1);
    this.save();
  }

  private save() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  // ✅ Método para guardar la compra en MongoDB
  guardarCompra(userId: string) {
    const compra = {
      userId,
      productos: this.cart
    };
    return this.http.post('http://localhost:3000/api/compras', compra);
  }
}
