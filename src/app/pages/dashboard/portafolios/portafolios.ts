import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { PortafolioService } from '../../../core/services/portafolio.service';
import { Portafolio } from '../../../core/models/portafolio.model';
import { ModalConfirmacion } from '../../../shared/components/modal-confirmacion/modal-confirmacion';
import { ActivosTabla } from '../activos-tabla/activos-tabla';

@Component({
  selector: 'app-portafolios',
  imports: [ReactiveFormsModule, CurrencyPipe, DatePipe, ModalConfirmacion, ActivosTabla],
  templateUrl: './portafolios.html',
  styleUrl: './portafolios.css',
})
export class Portafolios implements OnInit {
  private service = inject(PortafolioService);
  private fb = inject(FormBuilder);

  portafolios = this.service.portafolios;
  error = signal<string | null>(null);
  mostrarFormulario = signal(false);
  editandoId = signal<string | null>(null);
  aEliminar = signal<Portafolio | null>(null);

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(50)]],
    montoObjetivo: [0, [Validators.required, Validators.min(0)]],
  });

  ngOnInit(): void {
    this.service.cargar().subscribe({ error: (e) => this.mostrarError(e) });
  }

  nuevo(): void {
    this.editandoId.set(null);
    this.form.reset({ nombre: '', montoObjetivo: 0 });
    this.error.set(null);
    this.mostrarFormulario.set(true);
  }

  editar(p: Portafolio): void {
    this.editandoId.set(p._id);
    this.form.setValue({ nombre: p.nombre, montoObjetivo: p.montoObjetivo });
    this.error.set(null);
    this.mostrarFormulario.set(true);
  }

  cancelarFormulario(): void {
    this.mostrarFormulario.set(false);
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const datos = this.form.getRawValue();
    const id = this.editandoId();
    const operacion = id ? this.service.actualizar(id, datos) : this.service.crear(datos);

    operacion.subscribe({
      next: () => this.mostrarFormulario.set(false),
      error: (e) => this.mostrarError(e),
    });
  }

  pedirEliminar(p: Portafolio): void {
    this.aEliminar.set(p);
  }

  confirmarEliminar(): void {
    const p = this.aEliminar();
    if (!p) return;

    this.service.eliminar(p._id).subscribe({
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
