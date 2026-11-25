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
    this.sprites = Array.from({ length: 6 }, (_, indice) => {
      const imagem = new Image();
      imagem.src = `imagens/inimigo_frente_${indice + 1}.png`;
      return imagem;
    });
    this.frame = 0;
    this.tempoAnimacao = 0;
    this.intervaloAnimacao = 0.12;
  }

  atualizar(dt, mapa, ocupadaPorBomba) {
    // Atualiza animação e movimento do inimigo.
    this.cooldown -= dt;
    // Escolhe direção e tenta mover a cada intervaloPasso segundos.
    if (this.cooldown <= 0) {
      this.cooldown = this.intervaloPasso;
      this._escolherDirecao(mapa, ocupadaPorBomba);

      const nc = this.pos.col + this.dir.dc;
      const nr = this.pos.row + this.dir.dr;
      // Tenta mover para a célula na direção escolhida.
      if (mapa.caminhavel(nc, nr) && !ocupadaPorBomba(nc, nr)) {
        this.pos.col = nc;
        this.pos.row = nr;
      } else {
        this.dir = { dc: 0, dr: 0 };
      }
    }

    const proximaCol = this.pos.col + this.dir.dc;
    const proximaLinha = this.pos.row + this.dir.dr;
    const andando =
      (this.dir.dc !== 0 || this.dir.dr !== 0) &&
      mapa.caminhavel(proximaCol, proximaLinha) &&
      !ocupadaPorBomba(proximaCol, proximaLinha);
    
    if (!andando) {
      this.frame = 0;
      this.tempoAnimacao = 0;
      return;
    }

    this.tempoAnimacao += dt;
    // Atualiza o frame da animação de caminhada.
    while (this.tempoAnimacao >= this.intervaloAnimacao) {
      this.frame = (this.frame + 1) % this.sprites.length;
      this.tempoAnimacao -= this.intervaloAnimacao;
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
    const sprite = this.sprites[this.frame];
    if (!sprite.complete || sprite.naturalWidth === 0) return;

    const largura = tamanhoCelula * 0.8;
    const altura = tamanhoCelula * 1.2;
    const x = this.pos.col * tamanhoCelula + (tamanhoCelula - largura) / 2;
    const y = (this.pos.row + 1) * tamanhoCelula - altura;
    api.imagem(sprite, x, y, largura, altura);
  }
}
