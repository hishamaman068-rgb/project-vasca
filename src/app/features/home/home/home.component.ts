import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit, OnInit {
  featuredProducts: Product[] = [];

  constructor(
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.featuredProducts = products.slice(0, 6); // Take first 6 as featured
    });
  }

  // toggleSound(video: HTMLVideoElement) {
  // video.muted = !video.muted;

  enableSound(video: HTMLVideoElement) {
  video.muted = false;
}

 ngAfterViewInit() {
    const video = document.querySelector('video') as HTMLVideoElement;
    if (video) {
      video.muted = true;   
      video.play();         
    }
  }
  goToProduct(id:number) {
  this.router.navigate(['/products', id]);
}

openImage(url: string) {
  window.open(url, '_blank');
}
  
}

