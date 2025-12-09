import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id?: string;
  nombre?: string;
  email: string;
  
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  apiUrl = 'http://localhost:3000/api/auth';

  private userSubject: BehaviorSubject<User | null>;
  public user$: Observable<User | null>;

  constructor(private http: HttpClient) {
    let storedUser: User | null = null;

    if (typeof window !== 'undefined' && window.localStorage) {
      const userStr = localStorage.getItem('usuario');
      if (userStr) storedUser = JSON.parse(userStr);
    }

    this.userSubject = new BehaviorSubject<User | null>(storedUser);
    this.user$ = this.userSubject.asObservable();
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password });
  }

  register(nombre: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, { nombre, email, password });
  }

  guardarSesion(token: string, userId: User) {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('token', token);
      localStorage.setItem('usuario', JSON.stringify(userId));
    }
    this.userSubject.next(userId);
  }

  obtenerUsuario(): User | null {
    return this.userSubject.value;
  }

  logout() {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.clear();
    }
    this.userSubject.next(null);
  }
}
