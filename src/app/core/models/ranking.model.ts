export interface ItemRanking {
  ticker: string;
  nombre: string;
  tipo: 'ACCION' | 'CEDEAR' | 'BONO';
  totalInvertido: number;
  valorActual: number;
  cantidadInversores: number;
  variacionPorcentaje: number;
}