/**
 * Bomba com fusível e explosão em cruz.
 * Responsabilidade: temporização, alcance e ocupação/dano da explosão.
 */
class Bomba {
  constructor(col, row, alcance = 2, tempoFusivel = 2.2, tempoExplosao = 0.45) {
    this.pos = new Celula(col, row);
    this.alcance = alcance;
    this.tempoFusivel = tempoFusivel;
    this.tempoExplosao = tempoExplosao;
    this.explodindo = false;
    this.celulas = [];
    this.finalizada = false;
  }

  atualizar(dt, mapa) {
    if (this.finalizada) return;

    if (!this.explodindo) {
      this.tempoFusivel -= dt;
      if (this.tempoFusivel <= 0) this._iniciarExplosao(mapa);
      return;
    }

    this.tempoExplosao -= dt;
    if (this.tempoExplosao <= 0) this.finalizada = true;
  }

  _iniciarExplosao(mapa) {
    this.explodindo = true;
    EfeitosSonoros.tocarSom("bomb_explosion", false, true);
    this.celulas = [this.pos.clonar()];

    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    for (const [dc, dr] of dirs) {
      for (let i = 1; i <= this.alcance; i++) {
        const c = this.pos.col + dc * i;
        const r = this.pos.row + dr * i;
        const tile = mapa.get(c, r);

        if (tile === TILE.FIXO) break;

        this.celulas.push(new Celula(c, r));
        if (tile === TILE.QUEBRAVEL) {
          mapa.set(c, r, TILE.VAZIO);
          break;
        }
      }
    }
  }

  /** Bloqueia passagem enquanto o fusível está ativo. */
  solidaEm(col, row) {
    return !this.explodindo && this.pos.col === col && this.pos.row === row;
  }

  atinge(col, row) {
    return (
      this.explodindo &&
      this.celulas.some((c) => c.col === col && c.row === row)
    );
  }

  desenhar(api, tamanhoCelula) {
    if (this.explodindo) {
      for (const cel of this.celulas) {
        DesenhoGrade.celula(
          api,
          cel.col,
          cel.row,
          tamanhoCelula,
          COR.EXPLOSAO,
          2,
        );
      }
      return;
    }

    DesenhoGrade.celula(
      api,
      this.pos.col,
      this.pos.row,
      tamanhoCelula,
      COR.BOMBA,
      8,
    );
    const { x, y } = DesenhoGrade.px(this.pos.col, this.pos.row, tamanhoCelula);
    api.preenchimento(COR.BOMBA_PAVIO);
    api.ponto(x + tamanhoCelula / 2, y + tamanhoCelula / 2 - 6, 3);
  }
}
