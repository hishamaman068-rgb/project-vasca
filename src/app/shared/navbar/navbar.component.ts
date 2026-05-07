import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { WishlistService } from 'src/app/core/services/wishlist.service';
import { CartService,CartItem } from 'src/app/core/services/cart.service';
import { Product } from 'src/app/core/models/product.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  isLoggedIn = false;
  wishlistCount = 0;
  cartCount = 0;
  user: any = null;
  searchQuery = '';

  constructor(
    private router: Router,
    private wishlistService: WishlistService,
    private cartService: CartService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {

    // 🔄 Update user info on route change
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkLoginStatus();
        this.loadUser();
      }
    });

    this.checkLoginStatus();
    this.loadUser();

    // ❤️ Wishlist count live update
    this.wishlistService.wishlist$.subscribe((items: Product[]) => {
      this.wishlistCount = items.length;
    });

    // 🛒 Cart count live update
    this.cartService.cartItems$.subscribe((items: CartItem[]) => {
      this.cartCount = items.reduce((total, item) => total + item.quantity, 0);
    });
  }

  loadUser() {
    const data = localStorage.getItem('currentUser');
    this.user = data ? JSON.parse(data) : null;
  }

  checkLoginStatus() {
    this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  }

 
logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');

  // 🔥 FORCE EMPTY STATE (NOT loadCart)
  this.cartService.clearCart();
  this.wishlistService.clearWishlist();

  this.isLoggedIn = false;
  this.user = null;

  this.toastr.success('Logged out successfully', 'Logout');
  this.router.navigate(['/auth/login']);
}

  // 🔍 Search
  search() {
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) return;

    this.router.navigate(['/products'], {
      queryParams: { search: query }
    });
  }

  goToLogin() {
    this.router.navigate(['/auth/login']);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goToWishlist() {
    this.router.navigate(['/wishlist']);
  }

  goToAllProducts() {
    this.router.navigate(['/products']);
  }
}