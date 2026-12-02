/**
 * Jogador controlado pelo teclado.
 * Responsabilidade: intenção de movimento, direção, animação e estado de vida.
 * É um Sprite (via EntidadeGrade); os quadros são carregados pela API
 * (carregarFrames) e injetados pelo jogo.
 */
class Jogador extends EntidadeGrade {
  /**
   * @param {number} col
   * @param {number} row
   * @param {number} tamanhoCelula
   * @param {{baixo: Image[], cima: Image[], direita: Image[], esquerda: Image[], knockout: Image[]}} animacoes
   * @param {number} velocidade Pixels por segundo.
   */
  constructor(
    col,
    row,
    tamanhoCelula,
    animacoes,
    velocidade = MOVIMENTO.VELOCIDADE_JOGADOR,
  ) {
    super(col, row, tamanhoCelula, velocidade);
    this.animacoes = animacoes;
    this.vivo = true;
    this.direcao = "baixo";
    this.setAnimacao(this.animacoes.baixo);
  }

  atualizar(dt, teclas, mapa, ocupadaPorBomba) {
    if (!this.vivo) return;

    const { dc, dr } = this._direcaoTeclas(teclas);
    const querMover = dc !== 0 || dr !== 0;

    if (querMover) {
      if (this.andando) {
        // Permite voltar no meio do passo, o que deixa o controle mais ágil.
        if (this.ehOposto(dc, dr)) {
          this.inverterPasso();
          this._virarPara(dc, dr);
        }
      } else {
        this._virarPara(dc, dr);
        if (this.podeIr(dc, dr, mapa, ocupadaPorBomba)) {
          this.iniciarPasso(this.pos.col + dc, this.pos.row + dr);
        }
      }
    }

    // Se um passo termina e o próximo começa no frame seguinte, a animação
    // não é reiniciada: a caminhada fica contínua enquanto a tecla é mantida.
    if (this.andando) this.atualizarMovimento(dt);
    else this.reiniciarAnimacao();
  }

  /** Atualiza a direção e troca a animação (só reinicia se a direção mudou). */
  _virarPara(dc, dr) {
    this.direcao =
      dc < 0 ? "esquerda" : dc > 0 ? "direita" : dr < 0 ? "cima" : "baixo";
    this.setAnimacao(this.animacoes[this.direcao]);
  }

  _direcaoTeclas(teclas) {
    if (teclas["ArrowLeft"] || teclas["KeyA"]) {
      return { dc: -1, dr: 0 };
    }
    if (teclas["ArrowRight"] || teclas["KeyD"]) {
      return { dc: 1, dr: 0 };
    }
    if (teclas["ArrowUp"] || teclas["KeyW"]) {
      return { dc: 0, dr: -1 };
    }
    if (teclas["ArrowDown"] || teclas["KeyS"]) {
      return { dc: 0, dr: 1 };
    }
    return { dc: 0, dr: 0 };
  }

  /** Cria bomba na célula atual, se as regras do jogo permitirem. */
  criarBomba(alcance) {
    return new Bomba(this.pos.col, this.pos.row, alcance);
  }

  morrer() {
    if (!this.vivo) {
      return;
    }
    this.vivo = false;
    this.interromperMovimento();
    EfeitosSonoros.tocarSom("death", true);
    this.setAnimacao(this.animacoes.knockout);
  }

  /** Avança a animação de knockout uma única vez (para no último quadro). */
  atualizarAnimacao() {
    if (this.vivo || this.frameAtual >= this.animacaoAtual.length - 1) {
      return;
    }

    this.avancarAnimacao();
  }
}
