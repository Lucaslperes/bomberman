/**
 * Mapa em grade: paredes fixas (padrão clássico) + blocos quebráveis.
 * Responsabilidade: estado e consultas do terreno.
 */
class Mapa {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.grade = [];
  }

  gerar(chanceQuebravel = 0.55) {
    this.grade = [];
    for (let r = 0; r < this.rows; r++) {
      const linha = [];
      for (let c = 0; c < this.cols; c++) {
        linha.push(this._tileInicial(c, r, chanceQuebravel));
      }
      this.grade.push(linha);
    }
    this._limparSpawn(1, 1);
  }

  _tileInicial(c, r, chanceQuebravel) {
    const borda =
      c === 0 || r === 0 || c === this.cols - 1 || r === this.rows - 1;
    const pilar = c % 2 === 0 && r % 2 === 0;
    if (borda || pilar) return TILE.FIXO;
    return Math.random() < chanceQuebravel ? TILE.QUEBRAVEL : TILE.VAZIO;
  }

  /** Garante espaço livre no canto do jogador (3 células em L). */
  _limparSpawn(col, row) {
    const livres = [
      [col, row],
      [col + 1, row],
      [col, row + 1],
    ];
    for (const [c, r] of livres) {
      if (this.dentro(c, r) && this.grade[r][c] !== TILE.FIXO) {
        this.grade[r][c] = TILE.VAZIO;
      }
    }
  }

  dentro(col, row) {
    return col >= 0 && row >= 0 && col < this.cols && row < this.rows;
  }

  get(col, row) {
    return this.dentro(col, row) ? this.grade[row][col] : TILE.FIXO;
  }

  set(col, row, tile) {
    if (this.dentro(col, row)) this.grade[row][col] = tile;
  }

  caminhavel(col, row) {
    return this.get(col, row) === TILE.VAZIO;
  }

  /** Células vazias, opcionalmente excluindo algumas posições. */
  celulasLivres(exceto = []) {
    const bloqueadas = new Set(exceto.map((c) => c.chave()));
    const livres = [];
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const cel = new Celula(c, r);
        if (this.caminhavel(c, r) && !bloqueadas.has(cel.chave())) {
          livres.push(cel);
        }
      }
    }
    return livres;
  }

  desenhar(api, tamanhoCelula) {
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const tile = this.get(c, r);
        if (tile === TILE.FIXO) {
          DesenhoGrade.celula(api, c, r, tamanhoCelula, COR.FIXO, 0);
        } else if (tile === TILE.QUEBRAVEL) {
          DesenhoGrade.celula(api, c, r, tamanhoCelula, COR.QUEBRAVEL, 2);
        }
      }
    }
  }
}
