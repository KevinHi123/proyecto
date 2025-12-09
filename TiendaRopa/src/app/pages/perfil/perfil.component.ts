import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../services/purchase.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../services/product.service';
import { NgFor } from '@angular/common';
import { TitleCasePipe } from '@angular/common';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [NgFor, TitleCasePipe, CurrencyPipe],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  historial: Product[] = [];
  categorias: { [key: string]: Product[] } = {};
  total: number = 0;

  constructor(
    private purchaseService: PurchaseService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const user = this.authService.obtenerUsuario();

    if (user && (user.id || user.id)) {
      const userId = user.id || user.id;

      this.purchaseService.obtenerCompras(userId).subscribe({
        next: (compras) => {
          
          this.historial = compras.flatMap((compra: any) => compra.productos);

          this.categorias = this.historial.reduce((acc, producto) => {
            if (!acc[producto.category]) acc[producto.category] = [];
            acc[producto.category].push(producto);
            return acc;
          }, {} as { [key: string]: Product[] });

          this.total = this.historial.reduce((sum, p) => sum + p.price, 0);
        },
        error: (err) => {
          console.error('Error al obtener compras', err);
        }
      });
    }
  }

  get categoriasKeys(): string[] {
    return Object.keys(this.categorias);
  }
}
