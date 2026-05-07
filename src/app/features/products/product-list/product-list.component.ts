import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchQuery: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.applyFilters();
    });

    this.route.queryParamMap.subscribe(params => {
      this.searchQuery = (params.get('search') || '').toLowerCase().trim();
      this.applyFilters();
    });
  }

applyFilters() {

  if (!this.searchQuery) {
    this.filteredProducts = [...this.products];
    return;
  }


  this.filteredProducts = this.products.filter(product =>
    product.name.toLowerCase().includes(this.searchQuery)
  );
}


  goToProduct(id: number) {
    this.router.navigate(['/products', id]);
  }
}