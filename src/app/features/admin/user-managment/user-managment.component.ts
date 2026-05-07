import { Component, OnInit } from '@angular/core';
import { OrdersService } from 'src/app/core/services/order.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-managment.component.html',
  styleUrls: ['./user-managment.component.css']
})
export class UsermanagmentComponent implements OnInit {

  users: any[] = [];
  userOrders: any[] = [];
  selectedUser: any = null;

  constructor(
    private orderService: OrdersService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  // 🔥 LOAD USERS FROM API (NOT localStorage)
  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.authService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: () => {
        this.toastr.error('Failed to load users');
      }
    });
  }

  // 👁 VIEW USER + ORDERS
  viewUser(user: any) {
    this.selectedUser = user;

    const allOrders = JSON.parse(localStorage.getItem('orders') || '{}');
    this.userOrders = allOrders[user.email] || [];
  }

  // 🔥 BLOCK / UNBLOCK USER (REAL FIX)
  blockUser(user: any) {

    const updatedUser = {
      ...user,
      isBlocked: !user.isBlocked
    };

    this.authService.updateUser(user.id, updatedUser).subscribe({
      next: () => {

        user.isBlocked = updatedUser.isBlocked;

        // 🔥 TOASTER MESSAGE
        if (user.isBlocked) {
          this.toastr.error('User has been blocked', 'Blocked');
        } else {
          this.toastr.success('User has been unblocked', 'Active');
        }
      },
      error: () => {
        this.toastr.error('Failed to update user');
      }
    });
  }

}