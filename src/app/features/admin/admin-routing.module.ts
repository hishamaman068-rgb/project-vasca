import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdminDashboardComponent } from './admin-landingpage/admin-landingpage.component';
import { ProductManagmentComponent } from './product-managment/product-managment.component';
import { UserOrdersComponent } from '../orders/user-orders/user-orders.component';
import { OrderManagmentComponent } from './order-managment/order-managment.component';
import { UsermanagmentComponent } from './user-managment/user-managment.component';

const routes: Routes = [
  { path: '', component: AdminDashboardComponent },

  { path: 'products', component: ProductManagmentComponent},
  { path: 'users', component:UsermanagmentComponent},
  { path: 'orders', component: OrderManagmentComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}