export interface Portafolio {
  _id: string;
  nombre: string;
  montoObjetivo: number;
  usuario: string;
  fechaAlta: string;
}

export type PortafolioForm = Pick<Portafolio, 'nombre' | 'montoObjetivo'>;