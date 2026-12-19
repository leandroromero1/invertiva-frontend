import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivoService } from '../../../core/services/activo.service';
import { PortafolioService } from '../../../core/services/portafolio.service';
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
  catalogo = this.activoService.catalogo;
  enEdicion = this.activoService.enEdicion;
  mostrarFormulario = signal(false);
  error = signal<string | null>(null);

  
  form = this.fb.nonNullable.group({
    ticker: ['', Validators.required],
    cantidad: [1, [Validators.required, Validators.min(0.01)]],
    precioCompra: [0, [Validators.required, Validators.min(0.01)]],
    precioActual: [0, [Validators.required, Validators.min(0.01)]],
    portafolio: [''],
  });

  
  private tickerElegido = toSignal(this.form.controls.ticker.valueChanges, { initialValue: '' });
  itemElegido = computed(() => this.catalogo().find((c) => c.ticker === this.tickerElegido()));

  constructor() {
    
    this.activoService.cargarCatalogo().subscribe({ error: (e) => this.mostrarError(e) });

    
    effect(() => {
      this.portafolioService.eliminaciones();
      this.activoService.cargar().subscribe({ error: (e) => this.mostrarError(e) });
    });

    
    effect(() => {
      const a = this.enEdicion();
      if (a) {
        this.form.reset({
          ticker: a.ticker,
          cantidad: a.cantidad,
          precioCompra: a.precioCompra,
          precioActual: a.precioActual,
          portafolio: a.portafolio ?? '',
        });
        this.form.controls.ticker.disable();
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
    this.form.controls.ticker.enable(); 
    this.form.reset({ ticker: '', cantidad: 1, precioCompra: 0, precioActual: 0, portafolio: '' });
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

    const { ticker, cantidad, precioCompra, precioActual, portafolio } = this.form.getRawValue();
    const editando = this.enEdicion();

    const operacion = editando
      ? 
        this.activoService.actualizar(editando._id, { cantidad, precioCompra, precioActual })
      : 
        this.activoService.crear({ ticker, cantidad, precioCompra, precioActual, portafolio: portafolio || null });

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