import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MensajeContacto {
  nombre: string;
  email: string;
  celular: string;
  mensaje: string;
  fecha?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ContactoService {
  private apiUrl = 'http://localhost:3000/api/contacto';

  constructor(private http: HttpClient) {}

  guardarMensaje(mensaje: MensajeContacto): Observable<any> {
    mensaje.fecha = new Date();
    return this.http.post(this.apiUrl, mensaje);
  }
}
