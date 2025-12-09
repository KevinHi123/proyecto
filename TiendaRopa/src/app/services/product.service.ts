export interface Product {
  id?: string;
  name: string;
  price: number;
  category: string;
  gender: string;
  imageName?: string;
  originalPrice?: number;
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:3000/api/products'; // Cambia si tu backend está en otra ruta

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }
}
