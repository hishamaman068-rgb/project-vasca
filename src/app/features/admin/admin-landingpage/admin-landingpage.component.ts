import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProductService } from 'src/app/core/services/product.service';
import { AuthService } from 'src/app/core/services/auth.service';
@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-landingpage.component.html',
  styleUrls: ['./admin-landingpage.component.css']
})

export class AdminDashboardComponent
implements OnInit {
  totalProducts = 0;
  totalUsers = 0;
  totalOrders = 0;
  totalRevenue = 0;
  sidebarExpand = false;



  constructor(
    private router: Router,
    private toastr: ToastrService,
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {

    this.loadDashboardData();

  }
  private loadDashboardData(): void {
    this.productService
      .getProducts()
      .subscribe({

        next: (products) => {

          this.totalProducts =
            products.length;

        },

        error: (err) => {

          console.error(
            'Products Error:',
            err
          );

        }

      });

    this.authService
      .getUsers()
      .subscribe({

        next: (users) => {

          this.totalUsers =
            users.length;

        },

        error: (err) => {

          console.error(
            'Users Error:',
            err
          );

        }

      });

    const rawOrders = JSON.parse(

      localStorage.getItem(
        'orders'
      ) || '{}'

    );

   
    const orders: any[] =

      Object.values(rawOrders)
      .flat() as any[];
    this.totalOrders = 0;

    orders.forEach((order: any) => {

      if (order.items) {

        order.items.forEach((item: any) => {

          this.totalOrders +=
            item.quantity || 0;

        });

      }

    });

    this.totalRevenue =
      this.calculateRevenue(orders);

  }
  private calculateRevenue(
    orders: any[]
  ): number {

    return orders.reduce(

      (
        total: number,
        order: any
      ) => {

        if (!order.items)
          return total;

        return total +

          order.items.reduce(

            (
              sum: number,
              item: any
            ) => {

              const price =
                item?.product?.price || 0;

              const qty =
                item?.quantity || 0;

              return sum +
                (price * qty);

            },

            0

          );

      },

      0

    );

  }

  goToDashboard(): void {

    this.router.navigate([
      '/admin/dashboard'
    ]);

  }

  goToProducts(): void {

    this.router.navigate([
      '/admin/products'
    ]);

  }

  goToUsers(): void {

    this.router.navigate([
      '/admin/users'
    ]);

  }

  goToOrders(): void {

    this.router.navigate([
      '/admin/orders'
    ]);

  }

  logout(): void {

   
    localStorage.removeItem(
      'isLoggedIn'
    );

    localStorage.removeItem(
      'currentUser'
    );

    
    this.toastr.success(
      'Logged out successfully',
      'Logout'
    );

    
    this.router.navigate([
      '/auth/login'
    ]);

  }

}