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
    this.ALCANCE = 1;
    this.QTD_INIMIGOS = 3;
    // Altura da área do mapa (a faixa de controles touch fica abaixo dela).
    this.alturaJogo = this.ROWS * this.CELULA;

    this.teclas = {};
    this.jogoIniciado = false;
    // BotaoTouch da API usado apenas para o teste de área (contem / foiClicado).
    this.menuJogar = new BotaoTouch("jogar", 180, 354, 240, 54, "JOGAR");
    this.mouse = { x: -1, y: -1 };
    this.mapa = new Mapa(this.COLS, this.ROWS);

    this._carregarSons();
    this._carregarAnimacoes();
    this.resetarJogo();
  }

  /** Carrega os quadros uma única vez, com carregarFrames() da API. */
  _carregarAnimacoes() {
    const pasta = SPRITE.PASTA;
    const caminhada = (dir) =>
      this.carregarFrames(`bomberman_walk_${dir}`, 3, pasta);

    this.animJogador = {
      baixo: caminhada("baixo"),
      cima: caminhada("cima"),
      direita: caminhada("direita"),
      esquerda: caminhada("esquerda"),
      knockout: this.carregarFrames("bomberman_knockout", 7, pasta),
    };
    this.animInimigo = this.carregarFrames("inimigo_frente", 6, pasta);
  }

  _carregarSons() {
    EfeitosSonoros.carregarSom("bomb_launch", "sons/bomb_launch.mp3");
    EfeitosSonoros.volumeSom("bomb_launch", 0.5);
    EfeitosSonoros.carregarSom("bomb_explosion", "sons/bomb_explosion.mp3");
    EfeitosSonoros.carregarSom("death", "sons/death.mp3");
  }

  iniciarJogo() {
    this.resetarJogo();
    this._criarControlesTouch();
    this.jogoIniciado = true;
  }

  resetarJogo() {
    this.mapa.gerar(0.5);
    this.jogador = new Jogador(1, 1, this.CELULA, this.animJogador);
    this.bombas = [];
    this.vitoria = false;
    this.jogoPausado = false;
    this.inimigos = this._criarInimigos(this.QTD_INIMIGOS);
  }

  _criarInimigos(qtd) {
    const spawn = new Celula(1, 1);
    const candidatos = this.mapa
      .celulasLivres([spawn])
      .filter(
        (c) => Math.abs(c.col - spawn.col) + Math.abs(c.row - spawn.row) >= 6,
      );

    for (let i = candidatos.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidatos[i], candidatos[j]] = [candidatos[j], candidatos[i]];
    }

    return candidatos
      .slice(0, qtd)
      .map((c) => new Inimigo(c.col, c.row, this.CELULA, this.animInimigo));
  }

  teclaPressionada(e) {
    // Os botões touch da API enviam só 'key'; o teclado real envia 'code'.
    const code = e.code ?? e.key;
    this.teclas[code] = true;

    if (!this.jogoIniciado) {
      if (code === "Enter") {
        this.iniciarJogo();
      }
      if (e.altKey && code === "KeyF") {
        this.telaCheia();
      }
      return;
    }

    if (code === "KeyP" && !e.repeat && this.jogador.vivo && !this.vitoria) {
      this.jogoPausado = !this.jogoPausado;
      this.teclas = {};
      return;
    }

    if (code === "Space") {
      this._plantarBomba();
    }
    if (code === "KeyR") {
      this.resetarJogo();
    }
    if (e.altKey && code === "KeyF") {
      this.telaCheia();
    }
  }

  teclaLiberada(e) {
    const code = e.code ?? e.key;
    this.teclas[code] = false;
  }

  /**
   * Cria os botões touch na faixa abaixo do mapa: D-pad (esquerda), pausa e
   * reiniciar (centro) e bomba (direita). Cada botão simula uma tecla via
   * teclaAssociada, então Jogador e as regras do jogo não precisam mudar.
   */
  _criarControlesTouch() {
    if (this.getBotaoTouch("cima")) {
      return;
    }

    const t = CONTROLES.TAMANHO_DPAD;
    const passo = t + CONTROLES.ESPACAMENTO;
    const cx = 105;
    const cy = this.alturaJogo + CONTROLES.ALTURA / 2;

    const neutro = [
      "rgba(30, 41, 59, 0.9)",
      "rgba(251, 191, 36, 0.85)",
      "rgba(248, 250, 252, 0.5)",
      "#f8fafc",
    ];
    const vermelho = [
      "rgba(239, 68, 68, 0.8)",
      "rgba(185, 28, 28, 0.95)",
      "rgba(254, 202, 202, 0.7)",
      "#f8fafc",
    ];

    const criar = (id, x, y, l, a, rotulo, tecla, fonte, cores = neutro) =>
      this.criarBotaoTouch(id, x, y, l, a, rotulo, tecla)
        .setCores(...cores)
        .setTamanhoFonte(fonte);

    // D-pad
    criar("cima", cx - t / 2, cy - t / 2 - passo, t, t, "▲", "ArrowUp", 24);
    criar("baixo", cx - t / 2, cy - t / 2 + passo, t, t, "▼", "ArrowDown", 24);
    criar(
      "esquerda",
      cx - t / 2 - passo,
      cy - t / 2,
      t,
      t,
      "◀",
      "ArrowLeft",
      24,
    );
    criar(
      "direita",
      cx - t / 2 + passo,
      cy - t / 2,
      t,
      t,
      "▶",
      "ArrowRight",
      24,
    );

    // Pausa e reiniciar
    criar("pausa", 245, cy - 55, 110, 50, "PAUSA", "KeyP", 16);
    criar("reiniciar", 245, cy + 5, 110, 50, "REINICIAR", "KeyR", 16);

    // Bomba
    criar("bomba", 430, cy - 65, 130, 130, "BOMBA", "Space", 22, vermelho);
  }

  cliqueDoMouse(e) {
    if (!this.jogoIniciado && this.menuJogar.foiClicado(e)) {
      this.iniciarJogo();
    }
  }

  movimentoDoMouse(e) {
    this.mouse.x = e.x;
    this.mouse.y = e.y;
  }

  _plantarBomba() {
    if (!this.jogador.vivo || this.vitoria) return;
    if (this.bombas.filter((b) => !b.explodindo).length >= this.MAX_BOMBAS) {
      return;
    }

    const jaTem = this.bombas.some(
      (b) => !b.explodindo && b.pos.igual(this.jogador.pos),
    );

    if (jaTem) {
      return;
    }

    this.bombas.push(this.jogador.criarBomba(this.ALCANCE));
    EfeitosSonoros.tocarSom("bomb_launch", false, true);
  }

  _bombaSolidaEm(col, row) {
    return this.bombas.some((b) => b.solidaEm(col, row));
  }

  atualizar(dt) {
    if (!this.jogoIniciado || this.jogoPausado) {
      return;
    }

    if (!this.jogador.vivo) {
      this.jogador.atualizarAnimacao();
      return;
    }

    if (this.vitoria) {
      return;
    }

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
    const atingido = (col, row) => this.bombas.some((b) => b.atinge(col, row));

    this.inimigos = this.inimigos.filter(
      (i) => !atingido(i.pos.col, i.pos.row),
    );

    if (atingido(this.jogador.pos.col, this.jogador.pos.row)) {
      this.jogador.morrer();
      return;
    }

    // colisao() da API: usa getBordas() das entidades (a célula inteira).
    for (const inimigo of this.inimigos) {
      if (this.colisao(inimigo, this.jogador)) {
        this.jogador.morrer();
        return;
      }
    }

    if (this.inimigos.length === 0) {
      this.vitoria = true;
    }
  }

  desenhar() {
    if (!this.jogoIniciado) {
      this._desenharMenu();
      return;
    }

    this.limparTela(COR.FUNDO);

    // Faixa dos controles touch (os botões são desenhados pela API por cima).
    this.preenchimento(COR.PAINEL_CONTROLES);
    this.retangulo(
      0,
      this.alturaJogo,
      this.larguraTela(),
      CONTROLES.ALTURA,
      Estilo.PREENCHIDO,
    );

    this.mapa.desenhar(this, this.CELULA);

    for (const bomba of this.bombas) {
      bomba.desenhar(this, this.CELULA);
    }

    this.desenharSprite(this.jogador);

    for (const inimigo of this.inimigos) {
      this.desenharSprite(inimigo);
    }

    this._desenharHud();

    if (this.jogoPausado) {
      this._preencherFundoEscuroOpaco();

      this.preenchimento(COR.TEXTO);
      this._textoCentralizado(
        "PAUSADO",
        this.larguraTela() / 2,
        this.alturaJogo / 2,
        32,
        "bold",
      );
      this.preenchimento(COR.TEXTO);
      this._textoCentralizado(
        "Pressione P para continuar",
        this.larguraTela() / 2,
        this.alturaJogo / 2 + 30,
        14,
      );
    }
  }

  _preencherFundoEscuroOpaco() {
    const corPreenchimentoAnterior = this.gc.fillStyle;

    this.preenchimento(COR.FUNDO_ESCURO_OPACO);

    this.retangulo(
      0,
      0,
      this.larguraTela(),
      this.alturaJogo,
      Estilo.PREENCHIDO,
    );

    this.preenchimento(corPreenchimentoAnterior);
  }

  _desenharMenu() {
    this.limparTela(COR.FUNDO);

    this.preenchimento("#111827");
    this.retangulo(
      0,
      0,
      this.larguraTela(),
      this.alturaTela(),
      Estilo.PREENCHIDO,
    );

    this.preenchimento("rgba(34, 197, 94, 0.06)");

    //Linhas de fundo
    //Linhas verticais
    for (let x = 20; x < this.larguraTela(); x += 40) {
      this.retangulo(x, 0, 1, this.alturaTela(), Estilo.PREENCHIDO);
    }
    //Linhas horizontais
    for (let y = 20; y < this.alturaTela(); y += 40) {
      this.retangulo(0, y, this.larguraTela(), 1, Estilo.PREENCHIDO);
    }

    this.preenchimento("#94a3b8");
    //Texto do menu
    this._textoCentralizado(
      "ARCADE  /  JOGO DE ESTRATÉGIA",
      300,
      73,
      13,
      "bold",
    );
    this.preenchimento("#f8fafc");
    //Título do jogo
    this._textoCentralizado("BOMBERMAN", 300, 137, 52, "bold");
    this.preenchimento("#fbbf24");
    this._textoCentralizado("SOBREVIVA. EXPLODA. VENÇA.", 300, 166, 15, "bold");

    this._desenharPranchaMenu();

    const b = this.menuJogar;
    //Verifica se o mouse está sobre o botão "Jogar"
    const sobreBotao = b.contem(this.mouse.x, this.mouse.y);

    this.preenchimento(sobreBotao ? "#fcd34d" : "#fbbf24");
    this.retangulo(b.x, b.y, b.largura, b.altura, Estilo.PREENCHIDO);
    this.preenchimento("#172033");
    this._textoCentralizado(
      b.rotulo,
      b.x + b.largura / 2,
      b.y + 35,
      18,
      "bold",
    );

    this.preenchimento("#cbd5e1");
    this._textoCentralizado("ENTER ou clique para começar", 300, 439, 14);
    this.preenchimento("#64748b");
    this._textoCentralizado(
      "WASD / SETAS  mover     -     ESPAÇO  bomba     -     R  reiniciar",
      300,
      478,
      13,
    );
  }

  /**
   * Desenha a prancha com o mapa de exemplo e os elementos do jogo.
   */
  _desenharPranchaMenu() {
    const x = 188;
    const y = 198;
    const celula = 32;
    const mapa = [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 2, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1],
    ];

    this.preenchimento("#0f172a");
    this.retangulo(
      x - 8,
      y - 8,
      celula * 7 + 16,
      celula * 5 + 16,
      Estilo.PREENCHIDO,
    );

    for (let row = 0; row < mapa.length; row++) {
      for (let col = 0; col < mapa[row].length; col++) {
        const tile = mapa[row][col];
        const px = x + col * celula;
        const py = y + row * celula;
        this.preenchimento(
          tile === 1 ? COR.FIXO : tile === 2 ? COR.QUEBRAVEL : COR.BOMBA,
        );
        this.retangulo(
          px + 1,
          py + 1,
          celula - 2,
          celula - 2,
          Estilo.PREENCHIDO,
        );
      }
    }

    this.preenchimento("#22c55e");
    this.circulo(x + celula + 8, y + celula + 8, 16, 16, Estilo.PREENCHIDO);
    this.preenchimento("#ef4444");
    this.circulo(
      x + celula * 5 + 8,
      y + celula * 3 + 8,
      16,
      16,
      Estilo.PREENCHIDO,
    );
    this.preenchimento("#0b1220");
    this.circulo(
      x + celula * 3 + 9,
      y + celula * 3 + 9,
      14,
      14,
      Estilo.PREENCHIDO,
    );
    this.preenchimento("#f87171");
    this.circulo(
      x + celula * 3 + 18,
      y + celula * 3 + 4,
      5,
      5,
      Estilo.PREENCHIDO,
    );
  }

  /** A API não possui alinhamento de texto, então usa o contexto (gc) diretamente. */
  _textoCentralizado(texto, x, y, tamanho, tipo = "normal") {
    this.empilhar();
    try {
      this.gc.textAlign = "center";
      this.texto(texto, x, y, tamanho, tipo);
    } finally {
      this.desempilhar();
    }
  }

  _desenharHud() {
    this.preenchimento(COR.TEXTO);
    this.texto(`Inimigos: ${this.inimigos.length}`, 12, 22, 16, "bold");
    this.texto(
      "Setas/WASD mover | Espaço bomba | R reiniciar",
      12,
      this.alturaJogo - 12,
      13,
    );

    if (!this.jogador.vivo) {
      this._preencherFundoEscuroOpaco();
      this.texto(
        "Você perdeu! Pressione R",
        160,
        this.alturaJogo / 2,
        22,
        "bold",
      );
    } else if (this.vitoria) {
      this.texto("Vitória! Pressione R", 190, this.alturaJogo / 2, 22, "bold");
    }
  }
}

window.addEventListener("load", () => {
  new Bomberman("Bomberman", "gameCanvas", 600, 520 + CONTROLES.ALTURA);
});
