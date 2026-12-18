import { Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivoService } from '../../../core/services/activo.service';
import { PortafolioService } from '../../../core/services/portafolio.service';
import { Activo } from '../../../core/models/activo.model';
import { ModalConfirmacion } from '../../../shared/components/modal-confirmacion/modal-confirmacion';

@Component({
  selector: 'app-activos-tabla',
  imports: [CurrencyPipe, DecimalPipe, ModalConfirmacion],
  templateUrl: './activos-tabla.html',
  styleUrl: './activos-tabla.css',
})
export class ActivosTabla {
  portafolioId = input<string | null>(null);

  private activoService = inject(ActivoService);
  private portafolioService = inject(PortafolioService);

  portafolios = this.portafolioService.portafolios;

  activos = computed(() =>
    this.activoService.activos().filter((a) => a.portafolio === this.portafolioId())
  );

  conDetalle = computed(() => this.portafolioId() !== null);

  error = signal<string | null>(null);
  aVender = signal<Activo | null>(null);
  aEliminar = signal<Activo | null>(null);

  editar(a: Activo): void {
    this.activoService.enEdicion.set(a);
  }

  mover(a: Activo, valor: string): void {
    this.error.set(null);
    this.activoService.mover(a._id, valor || null).subscribe({
      error: (e) => this.mostrarError(e),
    });
  }

  confirmarVenta(): void {
    const a = this.aVender();
    if (!a) return;
    this.activoService.vender(a._id).subscribe({
      next: () => this.aVender.set(null),
      error: (e) => {
        this.aVender.set(null);
        this.mostrarError(e);
      },
    });
  }

  confirmarEliminar(): void {
    const a = this.aEliminar();
    if (!a) return;
    this.activoService.eliminar(a._id).subscribe({
      next: () => this.aEliminar.set(null),
      error: (e) => {
        this.aEliminar.set(null);
        this.mostrarError(e);
      },
    });
  }

  private mostrarError(err: HttpErrorResponse): void {
    const errores = err.error?.errores as string[] | undefined;
    this.error.set(errores?.join('. ') ?? err.error?.mensaje ?? 'Ocurrió un error inesperado');
  }
}
