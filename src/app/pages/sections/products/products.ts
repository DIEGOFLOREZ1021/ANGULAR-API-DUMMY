import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../../services/product.service';
import { Product } from '../../../shared/models/product.model';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card';
import { ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent,CommonModule],
  templateUrl: './products.html'
})
export class ProductsComponent{

  products: Product[] = [];

  constructor(private productsService: ProductsService, private changeDetectorRef: ChangeDetectorRef) {
    this.loadProducts();
  }

  loadProducts(){
      this.productsService.getProducts().subscribe({
      next:(response) => {
        this.products = response.products;
        this.changeDetectorRef.detectChanges();
      },
      error:(error) => {
        console.error('Error fetching products:', error);
        this.changeDetectorRef.detectChanges();
      }
    });
  }
}
