import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ProductService } from './services/product.service';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  products: Product[] = [];

  product: Product = {
    productCode: '',
    productName: '',
    category: '',
    price: 0,
  };

  isEdit = false;
  selectedId = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (data) => (this.products = data),
      error: (err) => console.error(err),
    });
  }

  submitForm() {
    if (
      !this.product.productCode ||
      !this.product.productName ||
      !this.product.category ||
      !this.product.price
    ) {
      alert('All fields are required');
      return;
    }

    if (this.isEdit) {
      this.productService
        .updateProduct(this.selectedId, this.product)
        .subscribe(() => {
          this.resetForm();
          this.loadProducts();
        });
    } else {
      this.productService.addProduct(this.product).subscribe(() => {
        this.resetForm();
        this.loadProducts();
      });
    }
  }

  editProduct(p: Product) {
    this.product = { ...p };
    this.selectedId = p._id!;
    this.isEdit = true;
  }

  deleteProduct(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService
        .deleteProduct(id)
        .subscribe(() => this.loadProducts());
    }
  }

  resetForm() {
    this.product = {
      productCode: '',
      productName: '',
      category: '',
      price: 0,
    };
    this.isEdit = false;
    this.selectedId = '';
  }
}
