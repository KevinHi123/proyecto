import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  registrar(user: any) {
    return this.http.post('http://localhost:3000/api/users/registro', user);
  }

  obtener(uid: string) {
    return this.http.get(`http://localhost:3000/api/users/${uid}`);
  }
}
