import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from 'src/app/core/services/cart.service';
import { ProductService } from 'src/app/core/services/product.service';
import { ToastrService } from 'ngx-toastr';
import { Product } from 'src/app/core/models/product.model';

@Component({
  selector: 'app-checkout',

  templateUrl: './checkout.component.html',

  styleUrls: ['./checkout.component.css']
})

export class CheckoutComponent
implements OnInit {


  totalAmount: number = 0;

  address: any = null;

  name = '';

  phone = '';

  street = '';

  city = '';

  pincode = '';

  state = '';


  paymentMethod: string = '';

  isPaymentConfirmed: boolean = false;

  // 💳 CARD
  cardNumber = '';

  cardName = '';

  expiry = '';

  cvv = '';


  upiId = '';

  directProduct: Product | null = null;

  cartItems: any[] = [];

  constructor(

    private cartService: CartService,

    private router: Router,

    private toastrService: ToastrService,

    private productService: ProductService

  ) {}


  ngOnInit(): void {

    this.cartItems =
      this.cartService.getCartItems();

    if (

      this.cartItems &&
      this.cartItems.length > 0

    ) {

      this.totalAmount =
        this.cartService.getTotal();

    }
    else {

      const storedDirectProduct =

        localStorage.getItem(
          'directBuyProduct'
        );

      if (storedDirectProduct) {

        this.directProduct =

          JSON.parse(
            storedDirectProduct
          );

        if (this.directProduct) {

          this.totalAmount =
            this.directProduct.price;

        }

      }

    }
    const storedAddress =

      localStorage.getItem(
        'userAddress'
      );

    if (storedAddress) {

      this.address =

        JSON.parse(
          storedAddress
        );

    }

  }

  saveAddress(): void {

    if (

      !this.name ||
      !this.phone ||
      !this.street ||
      !this.city ||
      !this.pincode ||
      !this.state

    ) {

      alert(
        'Please fill all fields'
      );

      return;

    }

    this.address = {

      name: this.name,

      phone: this.phone,

      street: this.street,

      city: this.city,

      pincode: this.pincode,

      state: this.state

    };

    localStorage.setItem(

      'userAddress',

      JSON.stringify(this.address)

    );

    this.toastrService.success(
      'Address Saved'
    );

  }

  confirmPayment(): void {

    if (!this.paymentMethod) {

      alert(
        'Select payment method'
      );

      return;

    }

  
    if (

      this.paymentMethod ===
      'Credit Card'

    ) {

      if (

        !this.cardNumber ||
        !this.cardName ||
        !this.expiry ||
        !this.cvv

      ) {

        alert(
          'Fill all card details'
        );

        return;

      }

    }
    if (

      this.paymentMethod ===
      'UPI'

    ) {

      if (!this.upiId) {

        alert(
          'Enter UPI ID'
        );

        return;

      }

    }

    this.isPaymentConfirmed = true;

    this.toastrService.success(
      'Payment method confirmed'
    );
  }
  placeOrder(): void {
    if (!this.address) {

      alert(
        'Please add delivery address'
      );

      return;

    }
    if (!this.paymentMethod) {

      alert(
        'Please select payment method'
      );

      return;

    }

    if (!this.isPaymentConfirmed) {

      alert(
        'Please confirm payment'
      );

      return;

    }

    const currentUser = JSON.parse(

      localStorage.getItem(
        'currentUser'
      ) || '{}'

    );

    if (!currentUser?.email) {

      alert(
        'User not logged in'
      );

      return;

    }

    let itemsToSave: any[] = [];
    if (

      this.cartItems &&
      this.cartItems.length > 0

    ) {

      itemsToSave =
        this.cartService.getCartItems();

    }

    else if (this.directProduct) {

      itemsToSave = [

        {
          product: this.directProduct,
          quantity: 1
        }

      ];

    }
    if (itemsToSave.length === 0) {

      alert(
        'No items to order'
      );

      return;

    }

    const order = {

     
      id:
        'ORD-' + Date.now(),

      userEmail:
        currentUser.email,

      
      date:
        new Date().toISOString(),

      status:
        'Pending',

      paymentMethod:
        this.paymentMethod,

      paymentStatus:

        this.paymentMethod ===
        'Credit Card' ||

        this.paymentMethod ===
        'UPI'

          ? 'Paid'

          : 'Pending',

      address:
        this.address,

      items:
        itemsToSave,

      total:
        this.totalAmount

    };
    const allOrders = JSON.parse(

      localStorage.getItem(
        'orders'
      ) || '{}'

    );

    const email =
      currentUser.email;

   
    if (!allOrders[email]) {

      allOrders[email] = [];

    }
    allOrders[email].push(order);

  
    localStorage.setItem(

      'orders',

      JSON.stringify(allOrders)

    );

    console.log(
      'Updated Orders:',
      allOrders
    );
    itemsToSave.forEach(item => {

      const updatedProduct = {

        ...item.product,

        stock:
          item.product.stock -
          item.quantity

      };

      this.productService
        .updateProduct(updatedProduct)
        .subscribe({

          next: () => {

            console.log(
              'Stock updated'
            );

          },

          error: (err) => {

            console.error(err);

          }

        });

    });
    this.cartService.clearCart();

    localStorage.removeItem(
      'directBuyProduct'
    );

    this.toastrService.success(
      'Order Placed Successfully'
    );
    setTimeout(() => {

      this.router.navigate(
        ['/orders']
      );

    }, 300);

  }

}