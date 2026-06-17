import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEscaleno extends FiguraGeometrica {
  constructor(
    protected ladoA: number,
    protected ladoB: number,
    protected ladoC: number
  ) {
    super('Triángulo escaleno');
  }

  calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}
