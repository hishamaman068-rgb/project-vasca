import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AdminRoutingModule } from './admin-routing.module';
import { NgChartsModule } from 'ng2-charts';


import { ProductManagmentComponent } from './product-managment/product-managment.component';
import { OrderManagmentComponent } from './order-managment/order-managment.component';
import { UsermanagmentComponent } from './user-managment/user-managment.component';
import { AdminDashboardComponent } from './admin-landingpage/admin-landingpage.component';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component'; // ✅ FIXED

@NgModule({
  declarations: [
    AdminDashboardComponent,
    ProductManagmentComponent,
    OrderManagmentComponent,
    UsermanagmentComponent,
    AdminDashboardComponent,
    AdminSidebarComponent   // ✅ ADD THIS
  ],
  imports: [
    CommonModule,           
    FormsModule,
    AdminRoutingModule,
    NgChartsModule
  ]
})
export class AdminModule {}