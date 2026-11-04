/**
 * Inimigo com caminhada aleatória em grade.
 * Responsabilidade: escolher e executar passos válidos.
 */
class Inimigo {
  constructor(col, row, intervaloPasso = 0.45) {
    this.pos = new Celula(col, row);
    this.intervaloPasso = intervaloPasso;
    this.cooldown = Math.random() * intervaloPasso;
    this.dir = { dc: 0, dr: 0 };
  }

  atualizar(dt, mapa, ocupadaPorBomba) {
  this.cooldown -= dt;
    if (this.cooldown > 0) return;

    this.cooldown = this.intervaloPasso;
    this._escolherDirecao(mapa, ocupadaPorBomba);

    const nc = this.pos.col + this.dir.dc;
    const nr = this.pos.row + this.dir.dr;

    if (mapa.caminhavel(nc, nr) && !ocupadaPorBomba(nc, nr)) {
      this.pos.col = nc;
      this.pos.row = nr;
    } else {
      this.dir = { dc: 0, dr: 0 };
    }
  }

  _escolherDirecao(mapa, ocupadaPorBomba) {
    const dirs = [
      { dc: 1, dr: 0 },
      { dc: -1, dr: 0 },
      { dc: 0, dr: 1 },
      { dc: 0, dr: -1 },
    ];

    const continuaValida =
      this.dir.dc !== 0 || this.dir.dr !== 0
        ? mapa.caminhavel(
            this.pos.col + this.dir.dc,
            this.pos.row + this.dir.dr,
          ) &&
          !ocupadaPorBomba(
            this.pos.col + this.dir.dc,
            this.pos.row + this.dir.dr,
          )
        : false;

    // Mantém direção na maioria das vezes; às vezes vira.
    if (continuaValida && Math.random() > 0.25) return;

    const validas = dirs.filter((d) => {
      const c = this.pos.col + d.dc;
      const r = this.pos.row + d.dr;
      return mapa.caminhavel(c, r) && !ocupadaPorBomba(c, r);
    });

    if (validas.length === 0) {
      this.dir = { dc: 0, dr: 0 };
      return;
    }

    this.dir = validas[Math.floor(Math.random() * validas.length)];
  }

  colideCom(celula) {
    return this.pos.igual(celula);
  }

  desenhar(api, tamanhoCelula) {
    DesenhoGrade.agente(
      api,
      this.pos.col,
      this.pos.row,
      tamanhoCelula,
      COR.INIMIGO,
      COR.INIMIGO_PONTO,
    );
  }
}
