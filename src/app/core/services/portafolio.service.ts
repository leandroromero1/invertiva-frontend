import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Portafolio, PortafolioForm } from '../models/portafolio.model';

@Injectable({ providedIn: 'root' })
export class PortafolioService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/portafolios`;


  private _portafolios = signal<Portafolio[]>([]);
  portafolios = this._portafolios.asReadonly();

  eliminaciones = signal(0);

  cargar(): Observable<Portafolio[]> {
    return this.http.get<Portafolio[]>(this.url).pipe(
      tap((lista) => this._portafolios.set(lista))
    );
  }

  crear(datos: PortafolioForm): Observable<Portafolio> {
    return this.http.post<Portafolio>(this.url, datos).pipe(
      tap((nuevo) => this._portafolios.update((lista) => [...lista, nuevo]))
    );
  }

  actualizar(id: string, datos: PortafolioForm): Observable<Portafolio> {
    return this.http.put<Portafolio>(`${this.url}/${id}`, datos).pipe(
      tap((actualizado) =>
        this._portafolios.update((lista) => lista.map((p) => (p._id === id ? actualizado : p)))
      )
    );
  }

  eliminar(id: string): Observable<{ mensaje: string; activosLiberados: number }> {
    return this.http.delete<{ mensaje: string; activosLiberados: number }>(`${this.url}/${id}`).pipe(
      tap(() => {
        this._portafolios.update((lista) => lista.filter((p) => p._id !== id));
        this.eliminaciones.update((n) => n + 1);
      })
    );
  }
}