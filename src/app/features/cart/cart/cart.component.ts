import { Component, OnInit } from '@angular/core';
import { CartItem } from 'src/app/core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { CartService } from 'src/app/core/services/cart.service';
@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cartItems: CartItem[] = [];

  constructor(
    private cartService: CartService,
    private toastr: ToastrService,
    private router: Router  
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
    });
    this.cartService.loadCart();
  }

  increase(productId: number) {
    this.cartService.increaseQuantity(productId);
  }

  decrease(productId: number) {
    this.cartService.decreaseQuantity(productId);
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
    this.toastr.info('Item removed from cart');
  }

  getTotal() {
    return this.cartService.getTotal();
  }

  goToProducts() {
    this.router.navigate(['/products']); 
  }
}