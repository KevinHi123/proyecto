import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { NosotrosComponent } from './pages/nosotros/nosotros.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { PerfilComponent } from './pages/perfil/perfil.component';
import { CarritoComponent } from './pages/carrito/carrito.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { CarruselComponent } from './shared/carrusel/carrusel.component';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';

export const routes: Routes = [
    {path: '',redirectTo:'home', pathMatch:'full'},
    {path:'home', component:HomeComponent},
    {path:'nosotros', component:NosotrosComponent},
    {path:'contacto', component:ContactoComponent},
    {path:'login', component:LoginComponent},
    {path:'register', component:RegisterComponent},
    {path:'perfil', component:PerfilComponent},
    {path:'carrito', component:CarritoComponent},
    {path:'productos', component:ProductosComponent},
    {path:'carrusel', component:CarruselComponent},
    {path:'forms', component:FormsModule},
    {path:'browser', component:BrowserModule},
    {path: 'footer', component:FooterComponent},
    {path: 'navbar', component:NavbarComponent}
];