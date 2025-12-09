import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Product } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';  


@Component({
  standalone: true,
  selector: 'app-carrito',
  imports: [CommonModule, CurrencyPipe, NgFor],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent implements OnInit {
  productos: Product[] = [];
  total: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router,
    private authService: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.cargarCarrito();
  }

  cargarCarrito() {
    this.productos = this.cartService.getItems();
    this.total = this.cartService.getTotal();
  }

  eliminarDelCarrito(index: number) {
    this.cartService.removeItem(index);
    this.cargarCarrito();
  }

  seguirComprando() {
    this.router.navigate(['/productos']);
  }

  finalizarCompra() {
    const usuario = this.authService.obtenerUsuario();
  
    if (!usuario) {
      alert('Debes iniciar sesión para poder comprar.');
      this.router.navigate(['/login']);
      return;
    }

    const compra = {
      userId: usuario.id || usuario.id,  // usa el que tengas
      productos: this.productos
    };
  
    this.http.post('http://localhost:3000/api/compras', compra)
      .subscribe({
        next: () => {
          console.log('✔️ Compra enviada al backend correctamente');
        },
        error: (err) => {
          console.error('❌ Error al enviar la compra:', err);
        }
      });


    alert('¡Gracias por tu compra! Compra finalizada.');
    this.cartService.clearCart();
    this.cargarCarrito();
  }
}
