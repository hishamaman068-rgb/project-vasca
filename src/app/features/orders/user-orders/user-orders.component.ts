import {Component,OnInit} from '@angular/core'; 
@Component({
  selector: 'app-user-orders',
  templateUrl:  './user-orders.component.html',
  styleUrls:
    ['./user-orders.component.css']
})
export class UserOrdersComponent
implements OnInit {
  orders: any[] = [];
  ngOnInit(): void {
    this.loadOrders();
  }
  loadOrders(): void {
    try {
      const currentUser = JSON.parse(

        localStorage.getItem(
          'currentUser'
        ) || '{}'
      );
      const allOrders = JSON.parse(
        localStorage.getItem(
          'orders'
        ) || '{}'
      );
      this.orders =
        allOrders[
          currentUser.email
        ] || [];
      this.orders.sort(
        (a: any, b: any) =>
          new Date(b.date).getTime()
          -
          new Date(a.date).getTime()
      );
      console.log(
        'Current User Orders:',
        this.orders
      );
    }
    catch (error) {
      console.error(
        'Error loading orders:',
        error
      );

    }

  }

}