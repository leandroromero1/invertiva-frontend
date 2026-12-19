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


export interface ItemCatalogo {
  ticker: string;
  nombre: string;
  tipo: TipoActivo;
}


export interface ActivoForm {
  ticker: string;
  cantidad: number;
  precioCompra: number;
  precioActual: number;
  portafolio?: string | null;
}


export type ActivoEdicion = Pick<ActivoForm, 'cantidad' | 'precioCompra' | 'precioActual'>;
