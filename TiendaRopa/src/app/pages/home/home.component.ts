import { Component } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Product } from '../../services/product.service';
import { CarruselComponent } from "../../shared/carrusel/carrusel.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgFor, CarruselComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  productos: Product[] = [
    { name: 'Zapatilla Running', category: 'Zapatillas', gender: 'Hombre', price: 60, originalPrice: 80, imageName: 'zapatilla1.jpg' },
    { name: 'Camiseta Casual', category: 'Camisetas', gender: 'Mujer', price: 20, originalPrice: 25, imageName: 'camiseta1.jpeg' },
    { name: 'Camiseta Playera', category: 'Camisetas', gender: 'Unisex', price: 25, originalPrice: 30, imageName: 'camiseta2.jpg' }
  ];  

  constructor(private cartService: CartService) {}

  agregarAlCarrito(producto: Product): void {
    this.cartService.addItem(producto);
    alert(`✅"${producto.name}" agregado al carrito`);
  }
}
