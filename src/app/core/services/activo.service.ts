import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Activo, ActivoEdicion, ActivoForm, ItemCatalogo } from '../models/activo.model';

@Injectable({ providedIn: 'root' })
export class ActivoService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/activos`;

  private _activos = signal<Activo[]>([]);
  activos = this._activos.asReadonly();

  enEdicion = signal<Activo | null>(null);

  
  private _catalogo = signal<ItemCatalogo[]>([]);
  catalogo = this._catalogo.asReadonly();

  cargarCatalogo(): Observable<ItemCatalogo[]> {
    return this.http
      .get<ItemCatalogo[]>(`${environment.apiUrl}/catalogo`)
      .pipe(tap((lista) => this._catalogo.set(lista)));
  }


  cargar(): Observable<Activo[]> {
    return this.http.get<Activo[]>(this.url).pipe(tap((lista) => this._activos.set(lista)));
  }

  crear(datos: ActivoForm): Observable<Activo> {
    return this.http.post<Activo>(this.url, datos).pipe(
      tap((nuevo) => this._activos.update((lista) => [nuevo, ...lista]))
    );
  }

    actualizar(id: string, datos: ActivoEdicion): Observable<Activo> {
    return this.http.put<Activo>(`${this.url}/${id}`, datos).pipe(tap((a) => this.reemplazar(a)));
  }

  mover(id: string, portafolio: string | null): Observable<Activo> {
    return this.http
      .patch<Activo>(`${this.url}/${id}/portafolio`, { portafolio })
      .pipe(tap((a) => this.reemplazar(a)));
  }

  vender(id: string): Observable<Activo> {
    return this.http.patch<Activo>(`${this.url}/${id}/vender`, {}).pipe(tap((a) => this.reemplazar(a)));
  }

  eliminar(id: string): Observable<{ mensaje: string }> {
    return this.http.delete<{ mensaje: string }>(`${this.url}/${id}`).pipe(
      tap(() => this._activos.update((lista) => lista.filter((a) => a._id !== id)))
    );
  }

  private reemplazar(actualizado: Activo): void {
    this._activos.update((lista) => lista.map((a) => (a._id === actualizado._id ? actualizado : a)));
  }
}
