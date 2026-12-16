import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal-confirmacion',
  templateUrl: './modal-confirmacion.html',
  styleUrl: './modal-confirmacion.css',
})
export class ModalConfirmacion {
  // Datos que recibe del componente que lo usa
  titulo = input('¿Confirmar operación?');
  mensaje = input.required<string>();
  textoConfirmar = input('Confirmar');

  // Eventos que avisa hacia afuera
  confirmar = output<void>();
  cancelar = output<void>();
}