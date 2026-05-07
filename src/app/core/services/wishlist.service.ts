import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlistItems = new BehaviorSubject<Product[]>([]);
  wishlist$ = this.wishlistItems.asObservable();

  constructor() {
    // ❌ DON'T load here (wrong timing)
  }

  // 🔑 UNIQUE KEY PER USER
  private getWishlistKey(): string {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return user?.email ? `wishlist_${user.email}` : 'wishlist_guest';
  }

  // 🔥 LOAD AFTER LOGIN
  loadWishlist() {
    const data = localStorage.getItem(this.getWishlistKey());
    this.wishlistItems.next(data ? JSON.parse(data) : []);
  }

  getWishlist() {
    return this.wishlistItems.getValue();
  }

  addToWishlist(product: Product) {
    const items = this.getWishlist();

    // ❌ prevent duplicates
    if (items.find(p => p.id === product.id)) return;

    const updated = [...items, product];

    this.wishlistItems.next(updated); // 🔥 UI update
    localStorage.setItem(this.getWishlistKey(), JSON.stringify(updated));
  }

  removeFromWishlist(id: number) {
    const updated = this.getWishlist().filter(p => p.id !== id);

    this.wishlistItems.next(updated); // 🔥 UI update
    localStorage.setItem(this.getWishlistKey(), JSON.stringify(updated));
  }

  isInWishlist(productId: number): boolean {
    return this.getWishlist().some(p => p.id === productId);
  }

  clearWishlist() {
    this.wishlistItems.next([]);   // 🔥 MUST EXIST
  }
}