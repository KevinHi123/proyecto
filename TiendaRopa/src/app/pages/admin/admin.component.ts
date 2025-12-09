import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'app-admin',
  imports: [FormsModule, NgFor, CurrencyPipe],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  productos: Product[] = [];
  nuevo: Product = { name: '', category: '', gender: '', price: 0, imageUrl: '' };
  selectedImage: File | null = null;

  constructor(private http: HttpClient, private productService: ProductService) {}

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productService.getProducts().subscribe(data => this.productos = data);
  }

  onImageSelected(event: any) {
    this.selectedImage = event.target.files[0];
  }

  agregarProducto() {
    if (this.selectedImage) {
      const formData = new FormData();
      formData.append('image', this.selectedImage); 

      this.http.post<any>('http://localhost:3000/api/products/upload', formData).subscribe(response => {
        this.nuevo.imageUrl = response.imageUrl;
        this.guardarProducto();
      });
    } else {
      this.guardarProducto();
    }
  }

  guardarProducto() {
    this.http.post('http://localhost:3000/api/products', this.nuevo).subscribe(() => {
      this.nuevo = { name: '', category: '', gender: '', price: 0, imageUrl: '' };
      this.selectedImage = null;
      this.cargarProductos();
    });
  }

  eliminarProducto(id: string) {
    this.http.delete(`http://localhost:3000/api/products/${id}`).subscribe(() => {
      this.cargarProductos();
    });
  }
}
