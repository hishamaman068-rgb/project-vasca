import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
@Component({
  selector: 'app-product-managment',
  templateUrl: './product-managment.component.html',
  styleUrls: ['./product-managment.component.css']
})

export class ProductManagmentComponent implements OnInit {

  Products: Product[] = [];
  filteredProducts: Product[] = [];

  searchText: string = '';
  showForm: boolean = false;
  editingProduct: boolean = false;


  form: Product = {

    id: 0,
    name: '',
    price: 0,
    imageUrl: '',
    description: '',
    stock: 0
  };
  constructor(
    private productService: ProductService,
    private toastr: ToastrService
  ) {}
  ngOnInit(): void {
    this.loadProducts();
  }
  loadProducts(): void {
    this.productService
      .getProducts()
      .subscribe({
        next: (data: Product[]) => {
        this.Products = data;
        this.filterProducts();
        console.log(
         'Products Loaded:',
            data
          );
        },

        error: (err: any) => {
          console.error(
            'Error loading products:',
            err
          );

          this.toastr.error(
            'Failed to load products'
          );

        }

      });

  }

  filterProducts(): void {

    
    if (!this.searchText.trim()) {

      this.filteredProducts =
        [...this.Products];

      return;

    }

    
    this.filteredProducts =
      this.Products.filter(product =>

        product.name
          ?.toLowerCase()
          .includes(
            this.searchText.toLowerCase()
          )

      );

  }

  saveProduct(): void {

   
    if (
      !this.form.name ||
      !this.form.price
    ) {

      this.toastr.warning(
        'Please fill required fields'
      );

      return;

    }

    if (this.editingProduct) {

      this.productService
        .updateProduct(this.form)
        .subscribe({

          next: () => {

            this.toastr.success(
              'Product updated successfully'
            );

            this.loadProducts();

            this.clearForm();

          },

          error: (err: any) => {

            console.error(err);

            this.toastr.error(
              err.message
            );

          }

        });

    }

    else {

      const {
        id,
        ...newProduct
      } = this.form;

      this.productService
        .addProduct(newProduct as Product)
        .subscribe({

          next: () => {

            this.toastr.success(
              'Product added successfully'
            );

            this.loadProducts();

            this.clearForm();

          },

          error: (err: any) => {

            console.error(err);

            this.toastr.error(
              err.message
            );
          }
        });
    }
  }

  deleteProduct(id: number): void {
    const confirmDelete =
      confirm(
        'Are you sure you want to delete this product?'
      );

    if (!confirmDelete) return;

    this.productService
      .deleteProduct(id)
      .subscribe({

        next: () => {

          this.toastr.success(
            'Product deleted successfully'
          );

          this.loadProducts();
          if (this.form.id === id) {

            this.clearForm();

          }

        },

        error: (err: any) => {

          console.error(err);

          this.toastr.error(
            err.message
          );

        }

      });

  }

  editProduct(product: Product): void {

    this.form = {

      ...product

    };

    this.editingProduct = true;

    this.showForm = true;

  }

  clearForm(): void {

    this.form = {

      id: 0,

      name: '',

      price: 0,

      imageUrl: '',

      description: '',

      stock: 0

    };

    this.editingProduct = false;

    this.showForm = false;

  }


  openAddProduct(): void {

    this.clearForm();

    this.showForm = true;

  }

}