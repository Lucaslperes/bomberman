/**
 * Bomberman — orquestra mapa, jogador, bombas e inimigos.
 * Responsabilidade: ciclo de vida do jogo, regras e HUD.
 */
class Bomberman extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.COLS = 15;
    this.ROWS = 13;
    this.CELULA = 40;
    this.MAX_BOMBAS = 1;
    this.ALCANCE = 2;
    this.QTD_INIMIGOS = 3;

    this.teclas = {};
    this.mapa = new Mapa(this.COLS, this.ROWS);
    this.resetarJogo();
  }

  resetarJogo() {
    this.mapa.gerar(0.5);
    this.jogador = new Jogador(1, 1);
    this.bombas = [];
    this.vitoria = false;
    this.inimigos = this._criarInimigos(this.QTD_INIMIGOS);
  }

  _criarInimigos(qtd) {
    const spawn = new Celula(1, 1);
    const candidatos = this.mapa
      .celulasLivres([spawn])
      .filter(
        (c) =>
          Math.abs(c.col - spawn.col) + Math.abs(c.row - spawn.row) >= 6,
      );

    for (let i = candidatos.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidatos[i], candidatos[j]] = [candidatos[j], candidatos[i]];
    }

    return candidatos
      .slice(0, qtd)
      .map((c) => new Inimigo(c.col, c.row));
  }

  teclaPressionada(e) {
    this.teclas[e.code] = true;

    if (e.code === "Space") this._plantarBomba();
    if (e.code === "KeyR") this.resetarJogo();
    if (e.altKey && e.code === "KeyF") this.telaCheia();
  }

  teclaLiberada(e) {
    this.teclas[e.code] = false;
  }

  _plantarBomba() {
    if (!this.jogador.vivo || this.vitoria) return;
    if (this.bombas.filter((b) => !b.explodindo).length >= this.MAX_BOMBAS) {
      return;
    }

    const jaTem = this.bombas.some(
      (b) => !b.explodindo && b.pos.igual(this.jogador.pos),
    );
    if (jaTem) return;

    this.bombas.push(this.jogador.criarBomba(this.ALCANCE));
  }

  _bombaSolidaEm(col, row) {
    return this.bombas.some((b) => b.solidaEm(col, row));
  }

  atualizar(dt) {
    if (!this.jogador.vivo || this.vitoria) return;

    const ocupada = (c, r) => this._bombaSolidaEm(c, r);

    this.jogador.atualizar(dt, this.teclas, this.mapa, ocupada);

    for (const inimigo of this.inimigos) {
      inimigo.atualizar(dt, this.mapa, ocupada);
    }

    for (const bomba of this.bombas) {
      bomba.atualizar(dt, this.mapa);
    }
    this.bombas = this.bombas.filter((b) => !b.finalizada);

    this._checarDanos();
  }

  _checarDanos() {
    const atingido = (col, row) =>
      this.bombas.some((b) => b.atinge(col, row));

    this.inimigos = this.inimigos.filter(
      (i) => !atingido(i.pos.col, i.pos.row),
    );

    if (atingido(this.jogador.pos.col, this.jogador.pos.row)) {
      this.jogador.morrer();
      return;
    }

    for (const inimigo of this.inimigos) {
      if (inimigo.colideCom(this.jogador.pos)) {
        this.jogador.morrer();
        return;
      }
    }

    if (this.inimigos.length === 0) this.vitoria = true;
  }

  desenhar() {
    this.limparTela(COR.FUNDO);

    this.mapa.desenhar(this, this.CELULA);

    for (const bomba of this.bombas) {
      bomba.desenhar(this, this.CELULA);
    }

    this.jogador.desenhar(this, this.CELULA);

    for (const inimigo of this.inimigos) {
      inimigo.desenhar(this, this.CELULA);
    }

    this._desenharHud();
  }

  _desenharHud() {
    this.preenchimento(COR.TEXTO);
    this.texto(`Inimigos: ${this.inimigos.length}`, 12, 22, 16, "bold");
    this.texto(
      "Setas/WASD mover | Espaço bomba | R reiniciar",
      12,
      this.alturaTela() - 12,
      13,
    );

    if (!this.jogador.vivo) {
      this.texto(
        "Você perdeu! Pressione R",
        160,
        this.alturaTela() / 2,
        22,
        "bold",
      );
    } else if (this.vitoria) {
      this.texto(
        "Vitória! Pressione R",
        190,
        this.alturaTela() / 2,
        22,
        "bold",
      );
    }
  }
}

window.addEventListener("load", () => {
  new Bomberman("Bomberman", "gameCanvas", 600, 520);
});
