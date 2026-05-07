import {
  Component,
  OnInit
} from '@angular/core';

@Component({
  selector: 'app-order-managment',

  templateUrl:
    './order-managment.component.html',

  styleUrls:
    ['./order-managment.component.css']
})

export class OrderManagmentComponent
implements OnInit {
  orders: any[] = [];
  ngOnInit(): void {
    this.loadOrders();
  }
  loadOrders(): void {

    try {

      const data = JSON.parse(

        localStorage.getItem('orders')
        || '{}'

      );
      let allOrders =
        Object.values(data).flat();
      allOrders.sort(

        (a: any, b: any) =>

          new Date(b.date).getTime()

          -

          new Date(a.date).getTime()

      );

      this.orders = allOrders;

      console.log(
        'Sorted Orders:',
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
  updateStatus(
    order: any,
    status: string
  ): void {

    order.status = status;


    const allOrders = JSON.parse(

      localStorage.getItem('orders')
      || '{}'

    );
    Object.keys(allOrders).forEach(user => {

      allOrders[user] =
        allOrders[user].map((o: any) => {

          if (o.id === order.id) {

            return {

              ...o,

              status: status

            };

          }

          return o;

        });

    });
    localStorage.setItem(

      'orders',

      JSON.stringify(allOrders)

    );
    this.loadOrders();

  }

}