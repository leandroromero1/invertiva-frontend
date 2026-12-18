import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { RankingService } from '../../core/services/ranking.service';
import { ItemRanking } from '../../core/models/ranking.model';

@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private service = inject(RankingService);

  ranking = signal<ItemRanking[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.service.obtener().subscribe({
      next: (datos) => {
        this.ranking.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el ranking. Intentá más tarde.');
        this.cargando.set(false);
      },
    });
  }
}