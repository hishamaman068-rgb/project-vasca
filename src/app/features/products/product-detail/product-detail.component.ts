import {Component,OnInit} from '@angular/core';

import {
  ActivatedRoute,Router} from '@angular/router';

import {Product} from 'src/app/core/models/product.model';

import {  CartService} from 'src/app/core/services/cart.service';

import {ToastrService} from 'ngx-toastr';

import {WishlistService} from 'src/app/core/services/wishlist.service';

import {ProductService} from 'src/app/core/services/product.service';

@Component({
  selector: 'app-product-detail',

  templateUrl:
    './product-detail.component.html',

  styleUrls:
    ['./product-detail.component.css']
})

export class ProductDetailComponent
implements OnInit {
  product!: Product;

  
  isWishlisted: boolean = false;
  constructor(

    private route:
      ActivatedRoute,

    private router:
      Router,

    public cartService:
      CartService,

    private wishlistService:
      WishlistService,

    private toastrService:
      ToastrService,

    private productService:
      ProductService

  ) {}
  ngOnInit(): void {

    const productId = Number(

      this.route.snapshot
        .paramMap.get('id')

    );
    this.productService
      .getProductById(productId)
      .subscribe({

        next: (product) => {

          if (!product) {

            this.router.navigate([
              '/products'
            ]);

            return;

          }

          this.product = product;

          this.updateWishlistStatus();

        },

        error: (err) => {

          console.error(err);

        }

      });

  
    this.wishlistService
      .wishlist$
      .subscribe(() => {

        this.updateWishlistStatus();

      });

  }
  updateWishlistStatus(): void {

    if (this.product) {

      this.isWishlisted =

        this.wishlistService
          .isInWishlist(
            this.product.id
          );

    }

  }

  toggleWishlist(): void {

    const isLoggedIn =

      localStorage.getItem(
        'isLoggedIn'
      );

    if (!isLoggedIn) {

      this.router.navigate([
        '/auth/login'
      ]);

      return;

    }

    if (this.isWishlisted) {

      this.wishlistService
        .removeFromWishlist(
          this.product.id
        );

      this.toastrService.info(
        'Removed from wishlist'
      );

    }

    else {

      this.wishlistService
        .addToWishlist(
          this.product
        );

      this.toastrService.success(
        'Added to wishlist'
      );

    }

  }

  

  addToCart(): void {

  
    if (this.product.stock <= 0) {

      this.toastrService.error(
        'Product is out of stock'
      );

      return;

    }

    const isLoggedIn =

      localStorage.getItem(
        'isLoggedIn'
      );
    if (!isLoggedIn) {

      this.router.navigate([
        '/auth/login'
      ]);

      return;

    }

    
    const added =

      this.cartService
        .addToCart(
          this.product
        );

    if (added) {

      this.toastrService.success(
        'Added to cart'
      );

    }

    else {

      this.toastrService.warning(
        'Product already in cart'
      );

    }

  }
  buyNow(): void {

    if (this.product.stock <= 0) {

      this.toastrService.error(
        'Product is out of stock'
      );

      return;

    }

    const isLoggedIn =

      localStorage.getItem(
        'isLoggedIn'
      );

  
    if (!isLoggedIn) {

      this.router.navigate([
        '/auth/login'
      ]);

      return;

    }

    localStorage.setItem(

      'directBuyProduct',

      JSON.stringify(
        this.product
      )

    );

   
    this.router.navigate([
      '/checkout'
    ]);

  }

}