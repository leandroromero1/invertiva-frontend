import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UsuarioSesion {
  id: string;
  nombre: string;
  email: string;
}

interface LoginResponse {
  token: string;
  usuario: UsuarioSesion;
}

const TOKEN_KEY = 'invertiva_token';
const USUARIO_KEY = 'invertiva_usuario';

@Injectable({ providedIn: 'root' }) 
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  
  private usuarioActual = signal<UsuarioSesion | null>(this.leerUsuarioGuardado());
  usuario = this.usuarioActual.asReadonly();
  estaLogueado = computed(() => this.usuarioActual() !== null);

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap((resp) => {
          localStorage.setItem(TOKEN_KEY, resp.token);
          localStorage.setItem(USUARIO_KEY, JSON.stringify(resp.usuario));
          this.usuarioActual.set(resp.usuario);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USUARIO_KEY);
    this.usuarioActual.set(null);
    this.router.navigate(['/']); 
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private leerUsuarioGuardado(): UsuarioSesion | null {
    const guardado = localStorage.getItem(USUARIO_KEY);
    return guardado ? JSON.parse(guardado) : null;
  }
}