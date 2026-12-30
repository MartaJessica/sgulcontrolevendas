import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  login(dados: { email: string; password: string }) {
    return this.http.post(`${environment.apiUrl}/api/auth/login`, {
      email: dados.email,
      senha: dados.password,
    });
  }
}