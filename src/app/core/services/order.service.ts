import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class OrdersService {

  private apiUrl =
    'http://localhost:3000/orders';

  constructor(
    private http: HttpClient
  ) {}

  // ✅ GET ORDERS
  getOrders(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }

  // ✅ SAVE ORDER
  saveOrder(order: any): Observable<any> {

    return this.http.post(
      this.apiUrl,
      order
    );

  }

}