import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ItemRanking } from '../models/ranking.model';

@Injectable({ providedIn: 'root' })
export class RankingService {
  private http = inject(HttpClient);

  obtener(): Observable<ItemRanking[]> {
    return this.http.get<ItemRanking[]>(`${environment.apiUrl}/ranking`);
  }
}