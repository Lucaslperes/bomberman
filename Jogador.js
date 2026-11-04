/**
 * Jogador controlado pelo teclado.
 * Responsabilidade: posição, movimento em grade e estado de vida.
 */
class Jogador {
  constructor(col, row, intervaloPasso = 0.14) {
    this.pos = new Celula(col, row);
    this.intervaloPasso = intervaloPasso;
    this.cooldown = 0;
    this.vivo = true;
  }

  atualizar(dt, teclas, mapa, ocupadaPorBomba) {
    if (!this.vivo) return;

    this.cooldown -= dt;
    if (this.cooldown > 0) return;

    let dc = 0;
    let dr = 0;

    if (teclas["ArrowLeft"] || teclas["KeyA"]) dc = -1;
    else if (teclas["ArrowRight"] || teclas["KeyD"]) dc = 1;
    else if (teclas["ArrowUp"] || teclas["KeyW"]) dr = -1;
    else if (teclas["ArrowDown"] || teclas["KeyS"]) dr = 1;

    if (dc === 0 && dr === 0) return;
    if (this._tentarMover(dc, dr, mapa, ocupadaPorBomba)) {
      this.cooldown = this.intervaloPasso;
    }
  }

  _tentarMover(dc, dr, mapa, ocupadaPorBomba) {
    const nc = this.pos.col + dc;
    const nr = this.pos.row + dr;
    if (!mapa.caminhavel(nc, nr)) return false;
    if (ocupadaPorBomba(nc, nr)) return false;
    this.pos.col = nc;
    this.pos.row = nr;
    return true;
  }

  /** Cria bomba na célula atual, se as regras do jogo permitirem. */
  criarBomba(alcance) {
    return new Bomba(this.pos.col, this.pos.row, alcance);
  }

  estaEm(col, row) {
    return this.pos.col === col && this.pos.row === row;
  }

  morrer() {
    this.vivo = false;
  }

  desenhar(api, tamanhoCelula) {
    if (!this.vivo) return;
    DesenhoGrade.agente(
      api,
      this.pos.col,
      this.pos.row,
      tamanhoCelula,
      COR.JOGADOR,
      COR.JOGADOR_PONTO,
    );
  }
}
