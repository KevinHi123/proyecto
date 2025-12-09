import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './product.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PurchaseService {
  private apiUrl = 'http://localhost:3000/api/compras';

  constructor(private http: HttpClient) {}

  guardarCompra(userId: string, productos: Product[]) {
    return this.http.post(this.apiUrl, { userId, productos });
  }

  obtenerCompras(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${userId}`);
  }
}
