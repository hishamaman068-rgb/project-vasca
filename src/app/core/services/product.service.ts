import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import {
  Observable,
  throwError
} from 'rxjs';

import {
  catchError
} from 'rxjs/operators';

import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})

export class ProductService {

  // ✅ API URL
  private apiUrl = 'http://localhost:3000/products';

  constructor(
    private http: HttpClient
  ) {}

  // =====================================================
  // ✅ GET ALL PRODUCTS
  // =====================================================

  getProducts(): Observable<Product[]> {

    return this.http
      .get<Product[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );

  }

  // =====================================================
  // ✅ GET PRODUCT BY ID
  // =====================================================

  getProductById(id: number): Observable<Product> {

    return this.http
      .get<Product>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );

  }

  // =====================================================
  // ✅ ADD PRODUCT
  // =====================================================

  addProduct(product: Product): Observable<Product> {

    return this.http
      .post<Product>(this.apiUrl, product)
      .pipe(
        catchError(this.handleError)
      );

  }

  // =====================================================
  // ✅ UPDATE PRODUCT
  // =====================================================

  updateProduct(product: Product): Observable<Product> {

    return this.http
      .put<Product>(
        `${this.apiUrl}/${product.id}`,
        product
      )
      .pipe(
        catchError(this.handleError)
      );

  }

  // =====================================================
  // ✅ DELETE PRODUCT
  // =====================================================

  deleteProduct(id: number): Observable<any> {

    return this.http
      .delete(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );

  }



  private handleError(error: any) {

    console.error('Product API Error:', error);

    return throwError(() =>
      new Error(
        error?.message ||
        'Something went wrong with Product API'
      )
    );

  }

}