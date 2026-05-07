import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItems.asObservable();

  constructor() {
    // ❌ DO NOT load here
  }

  // 🔑 UNIQUE KEY PER USER
  private getCartKey(): string {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return user?.email ? `cart_${user.email}` : 'cart_guest';
  }

  // 🔥 LOAD AFTER LOGIN
  loadCart() {
    const data = localStorage.getItem(this.getCartKey());
    this.cartItems.next(data ? JSON.parse(data) : []);
  }

  getCartItems() {
    return this.cartItems.getValue();
  }

  isInCart(productId: number): boolean {
    return this.getCartItems().some(i => i.product.id === productId);
  }

  addToCart(product: Product): boolean {
    const items = this.getCartItems();
    const existing = items.find(i => i.product.id === product.id);

    if (existing) {
      return false; // Already in cart
    }

    const updated = [...items, { product, quantity: 1 }];
    this.cartItems.next(updated); // 🔥 UI update
    localStorage.setItem(this.getCartKey(), JSON.stringify(updated));
    return true;
  }
  getTotal(): number {
    return this.getCartItems().reduce((total: number, item: CartItem) => {
      return total + item.product.price * item.quantity;
    }, 0);
  }
  removeFromCart(productId: number) {
    const updated = this.getCartItems().filter(
      item => item.product.id !== productId
    );
    this.cartItems.next(updated);
    localStorage.setItem(this.getCartKey(), JSON.stringify(updated));
  }

  increaseQuantity(productId: number) {
    const updated = this.getCartItems().map(item =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    this.cartItems.next(updated);
    localStorage.setItem(this.getCartKey(), JSON.stringify(updated));
  }

  decreaseQuantity(productId: number) {
    const updated = this.getCartItems()
      .map(item =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0);

    this.cartItems.next(updated);
    localStorage.setItem(this.getCartKey(), JSON.stringify(updated));
  }

  clearCart() {
    this.cartItems.next([]);
    localStorage.removeItem(this.getCartKey());
  }
}