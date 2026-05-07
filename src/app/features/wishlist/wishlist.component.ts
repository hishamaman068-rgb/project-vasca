import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/core/models/product.model';
import { WishlistService } from 'src/app/core/services/wishlist.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent implements OnInit {

  wishlistItems: Product[] = [];

  constructor(
    private wishlistService: WishlistService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.wishlistService.wishlist$.subscribe(items => {
      this.wishlistItems = items;
    });

    this.wishlistService.loadWishlist();
  }

  goToProducts() {
    this.router.navigate(['/products']);
  }

  removeFromWishlist(id: number) {
    this.wishlistService.removeFromWishlist(id);
  }
}