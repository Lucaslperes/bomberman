/**
 * Jogador controlado pelo teclado.
 * Responsabilidade: posição, movimento em grade e estado de vida.
 */
class Jogador {
  constructor(col, row, intervaloPasso = 0.2) {
    this.pos = new Celula(col, row);
    this.intervaloPasso = intervaloPasso;
    this.cooldown = 0;
    this.vivo = true;
    this.direcao = "baixo";
    this.frame = 0;
    this.tempoAnimacao = 0;
    this.frameKnockout = 0;
    this.tempoKnockout = 0;
    this.intervaloAnimacao = 0.12;
    this.sprites = {
      baixo: this._carregarSprites("walk_baixo"),
      cima: this._carregarSprites("walk_cima"),
      direita: this._carregarSprites("walk_direita"),
      esquerda: this._carregarSprites("walk_esquerda"),
      knockout: this._carregarSprites("knockout"),
    };
  }

  atualizar(dt, teclas, mapa, ocupadaPorBomba) {
    if (!this.vivo) return;

    const { dc, dr } = this._direcaoTeclas(teclas);
    if (dc !== 0 || dr !== 0) {
      this.direcao =
        dc < 0 ? "esquerda" : dc > 0 ? "direita" : dr < 0 ? "cima" : "baixo";
    }

    const podeMover =
      (dc !== 0 || dr !== 0) &&
      mapa.caminhavel(this.pos.col + dc, this.pos.row + dr) &&
      !ocupadaPorBomba(this.pos.col + dc, this.pos.row + dr);

    if (podeMover) {
      this.tempoAnimacao += dt;
      while (this.tempoAnimacao >= this.intervaloAnimacao) {
        this.frame = (this.frame + 1) % this.sprites[this.direcao].length;
        this.tempoAnimacao -= this.intervaloAnimacao;
      }
    } else {
      this.frame = 0;
      this.tempoAnimacao = 0;
    }

    this.cooldown -= dt;
    if (this.cooldown > 0) return;

    if (dc === 0 && dr === 0) return;
    if (this._tentarMover(dc, dr, mapa, ocupadaPorBomba)) {
      this.cooldown = this.intervaloPasso;
    }
  }

  _direcaoTeclas(teclas) {
    if (teclas["ArrowLeft"] || teclas["KeyA"]) return { dc: -1, dr: 0 };
    if (teclas["ArrowRight"] || teclas["KeyD"]) return { dc: 1, dr: 0 };
    if (teclas["ArrowUp"] || teclas["KeyW"]) return { dc: 0, dr: -1 };
    if (teclas["ArrowDown"] || teclas["KeyS"]) return { dc: 0, dr: 1 };
    return { dc: 0, dr: 0 };
  }

  _carregarSprites(prefixo) {
    const quantidade = prefixo === "knockout" ? 7 : 3;
    return Array.from({ length: quantidade }, (_, indice) => {
      const imagem = new Image();
      imagem.src = `imagens/bomberman_${prefixo}_${indice + 1}.png`;
      return imagem;
    });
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
    if (!this.vivo) {
      return;
    }
    this.vivo = false;
    EfeitosSonoros.tocarSom("death", true);
    this.frameKnockout = 0;
    this.tempoKnockout = 0;
  }

  atualizarAnimacao(dt) {
    if (this.vivo || this.frameKnockout >= this.sprites.knockout.length - 1) {
      return;
    }

    this.tempoKnockout += dt;

    while (
      this.tempoKnockout >= this.intervaloAnimacao &&
      this.frameKnockout < this.sprites.knockout.length - 1
    ) {
      this.frameKnockout++;
      this.tempoKnockout -= this.intervaloAnimacao;
    }
  }

  desenhar(api, tamanhoCelula) {
    const sprite = this.vivo
      ? this.sprites[this.direcao][this.frame]
      : this.sprites.knockout[this.frameKnockout];

    if (!sprite.complete || sprite.naturalWidth === 0) {
      return;
    }

    const largura = tamanhoCelula * 0.8;
    const altura = tamanhoCelula * 1.2;
    const x = this.pos.col * tamanhoCelula + (tamanhoCelula - largura) / 2;
    const y = (this.pos.row + 1) * tamanhoCelula - altura;
    api.imagem(sprite, x, y, largura, altura);
  }
}
