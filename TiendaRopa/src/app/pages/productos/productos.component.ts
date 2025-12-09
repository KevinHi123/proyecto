import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgFor, CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent {
  sidebarOpen: boolean = false;

  // FILTROS NUEVOS
  categoriaSeleccionada: string = '';
  colorSeleccionado: string = '';

  categorias = ['Pantalones', 'Camisetas', 'Chompas', 'Sudaderas', 'Zapatillas', 'Gorras'];
  colores = ['Negro', 'Blanco', 'Azul', 'Rojo', 'Gris', 'Verde', 'Amarillo', 'Anaranjado', 'Rosado', 'Celeste', 'Café'];

  products = [
    { nombre: 'Pantalón Jeans', precio: 40, categoria: 'Pantalones', color: 'Azul', imageUrl: 'assets/img/pantalon2.jpg' },
    { nombre: 'Pantalón Casual', precio: 35, categoria: 'Pantalones', color: 'Cafe', imageUrl: 'assets/img/pantalon3.jpeg' },
    { nombre: 'Camiseta Blanca', precio: 20, categoria: 'Camisetas', color: 'Blanco', imageUrl: 'assets/img/camiseta3.jpg' },
    { nombre: 'Camiseta Negra', precio: 22, categoria: 'Camisetas', color: 'Negro', imageUrl: 'assets/img/camiseta4.jpg' },
    { nombre: 'Chompa Impermeable', precio: 45, categoria: 'Chompas', color: 'Anaranjada', imageUrl: 'assets/img/chompa2.jpg' },
    { nombre: 'Chompa Deportiva', precio: 48, categoria: 'Chompas', color: 'Azul', imageUrl: 'assets/img/chompa3.jpg' },
    { nombre: 'Sudadera Azul', precio: 38, categoria: 'Sudaderas', color: 'Azul', imageUrl: 'assets/img/sudadera1.jpg' },
    { nombre: 'Sudadera Gris', precio: 36, categoria: 'Sudaderas', color: 'Gris', imageUrl: 'assets/img/sudadera2.jpg' },
    { nombre: 'Zapatillas Nike', precio: 60, categoria: 'Zapatillas', color: 'Negro', imageUrl: 'assets/img/zapatilla2.jpg' },
    { nombre: 'Zapatillas Adidas', precio: 58, categoria: 'Zapatillas', color: 'Blanco', imageUrl: 'assets/img/zapatilla3.jpg' },

    { nombre: 'Pantaón Cargo', precio: 50, categoria: 'Pantalones', color: 'Negro', imageUrl: 'assets/img/pantalon1.jpg' },
    { nombre: 'Pantalón Cargo', precio: 60, categoria: 'Pantalones', color: 'Verde', imageUrl: 'assets/img/pantalon4.jpg' },
    { nombre: 'Pantalón Jeans', precio: 45, categoria: 'Pantalones', color: 'Azul', imageUrl: 'assets/img/pantalon5.jpg' },
    { nombre: 'Pantalón Casual', precio: 35, categoria: 'Pantalones', color: 'Rojo', imageUrl: 'assets/img/pantalon6.jpg' },
    { nombre: 'Pantalón Calentador', precio: 50, categoria: 'Pantalones', color: 'Amarillo', imageUrl: 'assets/img/pantalon7.jpg' },
   
    { nombre: 'Gorra Azul', precio: 15, categoria: 'Gorras', color: 'Azul', imageUrl: 'assets/img/gorra1.jpg' },
    { nombre: 'Gorra Roja', precio: 25, categoria: 'Gorras', color: 'Rojo', imageUrl: 'assets/img/gorra2.jpg' },
    { nombre: 'Gorra Negra', precio: 20, categoria: 'Gorras', color: 'Negro', imageUrl: 'assets/img/gorra3.jpg' },
    { nombre: 'Gorra Rosada', precio: 35, categoria: 'Gorras', color: 'Rosado', imageUrl: 'assets/img/gorra4.jpg' },
    { nombre: 'Gorra Celeste', precio: 30, categoria: 'Gorras', color: 'Celeste', imageUrl: 'assets/img/gorra5.jpg' },

    { nombre: 'Pantalón Calentador', precio: 50, categoria: 'Pantalones', color: 'Anaranjado', imageUrl: 'assets/img/pantalon8.jpg' },
    { nombre: 'Pantalón Jeans', precio: 45, categoria: 'Pantalones', color: 'Rosado', imageUrl: 'assets/img/pantalon9.jpg' },
    { nombre: 'Pantalón Calentador', precio: 40, categoria: 'Pantalones', color: 'Blanco', imageUrl: 'assets/img/pantalon10.jpg' },
    { nombre: 'Pantalón Jeans', precio: 55, categoria: 'Pantalones', color: 'Gris', imageUrl: 'assets/img/pantalon11.jpg' },
    { nombre: 'Gorra Blanca', precio: 15, categoria: 'Gorras', color: 'Blanco', imageUrl: 'assets/img/gorra11.jpg' },
   
    { nombre: 'Gorra Anaranjada', precio: 20, categoria: 'Gorras', color: 'Anaranjado', imageUrl: 'assets/img/gorra6.jpg' },
    { nombre: 'Gorra Negra', precio: 30, categoria: 'Gorras', color: 'Negro', imageUrl: 'assets/img/gorra7.jpg' },
    { nombre: 'Gorra Verde', precio: 25, categoria: 'Gorras', color: 'Verde', imageUrl: 'assets/img/gorra8.jpg' },
    { nombre: 'Gorra Gris', precio: 35, categoria: 'Gorras', color: 'Gris', imageUrl: 'assets/img/gorra9.jpg' },
    { nombre: 'Gorra Amarilla', precio: 30, categoria: 'Gorras', color: 'Amarillo', imageUrl: 'assets/img/gorra10.jpg' },
  ];

  // FUNCIÓN FILTRAR
  get productosFiltrados() {
    return this.products.filter(p =>
      (this.categoriaSeleccionada ? p.categoria === this.categoriaSeleccionada : true) &&
      (this.colorSeleccionado ? p.color === this.colorSeleccionado : true)
    );
  }

  constructor(private cartService: CartService, private router: Router) { }

  comprar(producto: any) {
    this.cartService.addItem({
      name: producto.nombre,
      price: producto.precio,
      category: producto.categoria,
      gender: '',
      imageName: producto.imagen
    });

    alert(`✅ "${producto.nombre}" fue agregado al carrito`);
    this.router.navigate(['/carrito']);
  }
}
