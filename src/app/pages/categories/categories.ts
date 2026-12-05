import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  products: Product[] = [];
  categories: string[] = ['laptops', 'smartphones', 'accessories', 'gaming', 'home appliances', 'cameras'];
  selectedCategory = 'laptops';
  categoryProducts: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
    this.selectCategory('laptops');
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.categoryProducts = this.products.filter((p) => p.category == category);
  }

  getCount(category: string): number {
    return this.products.filter((p) => p.category == category).length;
  }
}
