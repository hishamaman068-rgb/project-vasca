import { Component, Input, OnInit } from '@angular/core';
import { Product } from 'src/app/core/models/product.model';
import { Router } from '@angular/router';
import { WishlistService } from 'src/app/core/services/wishlist.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent implements OnInit {

  @Input() product!: Product;
  isWishlisted: boolean = false;

  constructor(
    private router: Router,
    private wishlistService: WishlistService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.updateWishlistStatus();

    this.wishlistService.wishlist$.subscribe(() => {
      this.updateWishlistStatus();
    });
  }

  goToDetails() {
    this.router.navigate(['/products', this.product.id]);
  }

  toggleWishlist(event: Event) {
    event.stopPropagation();

    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      this.toastr.warning('Please login to use wishlist', 'Login Required');
      this.router.navigate(['/auth/login']);
      return;
    }

    if (this.wishlistService.isInWishlist(this.product.id)) {
      this.wishlistService.removeFromWishlist(this.product.id);
      this.toastr.info('Removed from wishlist');
    } else {
      this.wishlistService.addToWishlist(this.product);
      this.toastr.success('Added to wishlist');
    }
  }

isInWishlist(): boolean {
  return this.wishlistService.isInWishlist(this.product.id);
}

  updateWishlistStatus() {
    this.isWishlisted = this.wishlistService.isInWishlist(this.product.id);
  }

}

