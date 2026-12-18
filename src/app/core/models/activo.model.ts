export type TipoActivo = 'ACCION' | 'CEDEAR' | 'BONO';

export interface Activo {
  _id: string;
  ticker: string;
  nombre: string;
  tipo: TipoActivo;
  cantidad: number;
  precioCompra: number;
  precioActual: number;
  portafolio: string | null;
  usuario: string;
  estado: 'ACTIVO' | 'VENDIDO';
  fechaAlta: string;
  fechaVenta: string | null;
  inversion: number;
  valorActual: number;
  resultado: number;
  resultadoPorcentaje: number;
  diasTenencia: number;
}

export interface ActivoForm {
  ticker: string;
  nombre: string;
  tipo: TipoActivo;
  cantidad: number;
  precioCompra: number;
  precioActual: number;
  portafolio?: string | null;
}
