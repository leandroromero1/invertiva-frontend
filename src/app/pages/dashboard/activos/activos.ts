import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivoService } from '../../../core/services/activo.service';
import { PortafolioService } from '../../../core/services/portafolio.service';
import { TipoActivo } from '../../../core/models/activo.model';
import { ActivosTabla } from '../activos-tabla/activos-tabla';

@Component({
  selector: 'app-activos',
  imports: [ReactiveFormsModule, ActivosTabla],
  templateUrl: './activos.html',
  styleUrl: './activos.css',
})
export class Activos {
  private activoService = inject(ActivoService);
  private portafolioService = inject(PortafolioService);
  private fb = inject(FormBuilder);

  portafolios = this.portafolioService.portafolios;
  enEdicion = this.activoService.enEdicion;
  mostrarFormulario = signal(false);
  error = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    ticker: ['', [Validators.required, Validators.maxLength(10), Validators.pattern(/^[A-Za-z0-9.]+$/)]],
    nombre: ['', [Validators.required, Validators.maxLength(80)]],
    tipo: ['ACCION' as TipoActivo, Validators.required],
    cantidad: [1, [Validators.required, Validators.min(0.01)]],
    precioCompra: [0, [Validators.required, Validators.min(0)]],
    precioActual: [0, [Validators.required, Validators.min(0)]],
    portafolio: [''],
  });

  constructor() {
    effect(() => {
      this.portafolioService.eliminaciones();
      this.activoService.cargar().subscribe({ error: (e) => this.mostrarError(e) });
    });

    effect(() => {
      const a = this.enEdicion();
      if (a) {
        this.form.reset({
          ticker: a.ticker,
          nombre: a.nombre,
          tipo: a.tipo,
          cantidad: a.cantidad,
          precioCompra: a.precioCompra,
          precioActual: a.precioActual,
          portafolio: a.portafolio ?? '',
        });
        this.error.set(null);
        this.mostrarFormulario.set(true);
        setTimeout(() =>
          document.getElementById('form-activo')?.scrollIntoView({ behavior: 'smooth' })
        );
      }
    });
  }

  nuevo(): void {
    this.enEdicion.set(null);
    this.form.reset({
      ticker: '', nombre: '', tipo: 'ACCION',
      cantidad: 1, precioCompra: 0, precioActual: 0, portafolio: '',
    });
    this.error.set(null);
    this.mostrarFormulario.set(true);
  }

  cancelar(): void {
    this.enEdicion.set(null);
    this.mostrarFormulario.set(false);
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { portafolio, ...datos } = this.form.getRawValue();
    const editando = this.enEdicion();

    const operacion = editando
      ? this.activoService.actualizar(editando._id, datos) // al editar no se cambia el portafolio
      : this.activoService.crear({ ...datos, portafolio: portafolio || null });

    operacion.subscribe({
      next: () => this.cancelar(),
      error: (e) => this.mostrarError(e),
    });
  }

  private mostrarError(err: HttpErrorResponse): void {
    const errores = err.error?.errores as string[] | undefined;
    this.error.set(errores?.join('. ') ?? err.error?.mensaje ?? 'Ocurrió un error inesperado');
  }
}
