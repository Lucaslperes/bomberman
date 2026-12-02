/**
 * Entidade animada que se move entre células da grade (base de Jogador e Inimigo).
 * Responsabilidade: unir o Sprite da API (imagem, animação, velocidade) com a
 * posição lógica (Celula). A decisão de "para onde ir" continua na grade; o
 * deslocamento visual até a célula-alvo é feito com Sprite.setVelocidade().
 */
class EntidadeGrade extends Sprite {
  /**
   * @param {number} col
   * @param {number} row
   * @param {number} tamanhoCelula
   * @param {number} velocidade Pixels por segundo.
   */
  constructor(col, row, tamanhoCelula, velocidade) {
    super(
      0,
      0,
      tamanhoCelula * SPRITE.PROPORCAO_LARGURA,
      tamanhoCelula * SPRITE.PROPORCAO_ALTURA,
    );
    this.pos = new Celula(col, row);
    this.tamanhoCelula = tamanhoCelula;
    this.velocidade = velocidade;
    this.delayAnimacao = SPRITE.ATRASO_ANIMACAO;

    // Passo em andamento (null quando parado).
    this.destino = null; // {px, py} do sprite ao chegar
    this.celulaOrigem = null;
    this.celulaDestino = null;
    this.dirPasso = { dc: 0, dr: 0 };

    this._sincronizarSprite();
  }

  /** Pixels (px, py) do sprite centralizado na célula, com os "pés" na base dela. */
  _posicaoSprite(col, row) {
    const t = this.tamanhoCelula;
    return {
      px: col * t + (t - this.l) / 2,
      py: (row + 1) * t - this.a,
    };
  }

  _sincronizarSprite() {
    const { px, py } = this._posicaoSprite(this.pos.col, this.pos.row);
    this.px = px;
    this.py = py;
  }

  /** Indica se há um passo em andamento. */
  get andando() {
    return this.destino !== null;
  }

  /** Indica se a célula vizinha (dc, dr) é caminhável e não está bloqueada por bomba. */
  podeIr(dc, dr, mapa, ocupadaPorBomba) {
    const c = this.pos.col + dc;
    const r = this.pos.row + dr;
    return mapa.caminhavel(c, r) && !ocupadaPorBomba(c, r);
  }

  /** Começa a deslizar até a célula (col, row), vizinha da atual. */
  iniciarPasso(col, row) {
    this.celulaOrigem = this.pos.clonar();
    this.celulaDestino = new Celula(col, row);
    this.dirPasso = { dc: col - this.pos.col, dr: row - this.pos.row };
    this.destino = this._posicaoSprite(col, row);
  }

  /** Indica se (dc, dr) é o sentido contrário ao do passo em andamento. */
  ehOposto(dc, dr) {
    return this.andando && dc === -this.dirPasso.dc && dr === -this.dirPasso.dr;
  }

  /** Volta para a célula de origem no meio do passo (inversão de direção). */
  inverterPasso() {
    [this.celulaOrigem, this.celulaDestino] = [
      this.celulaDestino,
      this.celulaOrigem,
    ];
    this.dirPasso = { dc: -this.dirPasso.dc, dr: -this.dirPasso.dr };
    this.destino = this._posicaoSprite(
      this.celulaDestino.col,
      this.celulaDestino.row,
    );
  }

  /**
   * Avança o passo em andamento. A velocidade (px por frame) é calculada com dt
   * e limitada à distância restante, para nunca ultrapassar a célula-alvo.
   * Sprite.atualizar() da API aplica vx/vy em px/py e avança a animação.
   */
  atualizarMovimento(dt) {
    if (!this.andando) {
      return;
    }

    const dx = this.destino.px - this.px;
    const dy = this.destino.py - this.py;
    const dist = Math.hypot(dx, dy);
    const passo = Math.min(this.velocidade * dt, dist);

    if (dist > 0) this.setVelocidade((dx / dist) * passo, (dy / dist) * passo);
    else this.setVelocidade(0, 0);

    this.avancarAnimacao();

    // A célula lógica é a mais próxima do sprite (muda na metade do caminho).
    const restante = dist - passo;
    const cel =
      restante <= this.tamanhoCelula / 2
        ? this.celulaDestino
        : this.celulaOrigem;
    this.pos.col = cel.col;
    this.pos.row = cel.row;

    if (restante <= 0) this._concluirPasso();
  }

  _concluirPasso() {
    this.setVelocidade(0, 0);
    this.px = this.destino.px;
    this.py = this.destino.py;
    this.destino = null;
    this.celulaOrigem = null;
    this.celulaDestino = null;
  }

  /** Para o sprite onde está (usado na morte, sem "teletransporte"). */
  interromperMovimento() {
    this.setVelocidade(0, 0);
    this.destino = null;
    this.celulaOrigem = null;
    this.celulaDestino = null;
  }

  /** Avança a animação usando o Sprite.atualizar() da API. */
  avancarAnimacao() {
    super.atualizar();
  }

  /** Volta ao primeiro quadro da animação atual (personagem parado). */
  reiniciarAnimacao() {
    this.frameAtual = 0;
    this.tickAtual = 0;
  }

  /**
   * Hitbox: quadrado do tamanho da célula sob os "pés" do sprite, reduzido pela
   * margem. Baseada nos pixels atuais, então a colisão acompanha o deslize.
   * Usada por this.colisao(a, b) da API.
   */
  getBordas() {
    const lado = this.tamanhoCelula - 2 * MOVIMENTO.MARGEM_COLISAO;
    const caixa = this._caixaColisao;
    caixa.x = this.px + this.l / 2 - lado / 2;
    caixa.y = this.py + this.a - this.tamanhoCelula + MOVIMENTO.MARGEM_COLISAO;
    caixa.largura = lado;
    caixa.altura = lado;
    return caixa;
  }

  estaEm(col, row) {
    return this.pos.col === col && this.pos.row === row;
  }
}
