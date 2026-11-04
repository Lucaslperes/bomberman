/**
 * Posição em células da grade.
 * Responsabilidade: coordenadas discretas e comparação.
 */
class Celula {
  constructor(col, row) {
    this.col = col;
    this.row = row;
  }

  igual(outra) {
    return this.col === outra.col && this.row === outra.row;
  }

  chave() {
    return `${this.col},${this.row}`;
  }

  clonar() {
    return new Celula(this.col, this.row);
  }
}
