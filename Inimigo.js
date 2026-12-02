/**
 * Inimigo com caminhada aleatória em grade.
 * Responsabilidade: escolher a próxima célula; o deslize até ela é feito por
 * EntidadeGrade (Sprite.setVelocidade). Os quadros são carregados pela API
 * (carregarFrames) e injetados pelo jogo.
 */
class Inimigo extends EntidadeGrade {
  /**
   * @param {number} col
   * @param {number} row
   * @param {number} tamanhoCelula
   * @param {Image[]} animacao Quadros de caminhada.
   * @param {number} velocidade Pixels por segundo.
   */
  constructor(
    col,
    row,
    tamanhoCelula,
    animacao,
    velocidade = MOVIMENTO.VELOCIDADE_INIMIGO,
  ) {
    super(col, row, tamanhoCelula, velocidade);
    this.dir = { dc: 0, dr: 0 };
    this.setAnimacao(animacao);
  }

  atualizar(dt, mapa, ocupadaPorBomba) {
    // Ao chegar numa célula, decide imediatamente o próximo passo.
    if (!this.andando) this._iniciarProximoPasso(mapa, ocupadaPorBomba);

    if (this.andando) this.atualizarMovimento(dt);
    else this.reiniciarAnimacao();
  }

  _iniciarProximoPasso(mapa, ocupadaPorBomba) {
    this._escolherDirecao(mapa, ocupadaPorBomba);

    if (this.podeIr(this.dir.dc, this.dir.dr, mapa, ocupadaPorBomba)) {
      this.iniciarPasso(this.pos.col + this.dir.dc, this.pos.row + this.dir.dr);
    } else {
      this.dir = { dc: 0, dr: 0 };
    }
  }

  _temDirecao() {
    return this.dir.dc !== 0 || this.dir.dr !== 0;
  }

  _escolherDirecao(mapa, ocupadaPorBomba) {
    const dirs = [
      { dc: 1, dr: 0 },
      { dc: -1, dr: 0 },
      { dc: 0, dr: 1 },
      { dc: 0, dr: -1 },
    ];

    const continuaValida =
      this._temDirecao() &&
      this.podeIr(this.dir.dc, this.dir.dr, mapa, ocupadaPorBomba);

    // Mantém direção na maioria das vezes; às vezes vira.
    if (continuaValida && Math.random() > 0.25) return;

    const validas = dirs.filter((d) =>
      this.podeIr(d.dc, d.dr, mapa, ocupadaPorBomba),
    );

    this.dir =
      validas.length === 0
        ? { dc: 0, dr: 0 }
        : validas[Math.floor(Math.random() * validas.length)];
  }
}
