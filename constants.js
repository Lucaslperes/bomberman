/**
 * Constantes compartilhadas do jogo Bomberman.
 */

/**
 * Enumeração de tipos de tile do mapa.
 * tile === 0: Vazio, tile === 1: Fixo, tile === 2: Quebrável
 * @readonly
 * @enum {number}
 */
const TILE = Object.freeze({
  VAZIO: 0,
  FIXO: 1,
  QUEBRAVEL: 2,
});

/**
 * Constantes de cores utilizadas no jogo.
 * @readonly
 * @enum {string}
 */
const COR = Object.freeze({
  FUNDO: "#1a1a2e",
  FIXO: "#4a5568",
  QUEBRAVEL: "#c4a574",
  JOGADOR: "#22c55e",
  JOGADOR_PONTO: "#bbf7d0",
  INIMIGO: "#ef4444",
  INIMIGO_PONTO: "#fecaca",
  BOMBA: "#1e293b",
  BOMBA_PAVIO: "#f87171",
  EXPLOSAO: "#fbbf24",
  TEXTO: "#f8fafc",
  FUNDO_ESCURO_OPACO: "rgba(15, 23, 42, 0.72)",
  PAINEL_CONTROLES: "#0f172a",
});

/**
 * Parâmetros dos sprites dos personagens (jogador e inimigos).
 * - PASTA: diretório das imagens, usado em carregarFrames().
 * - PROPORCAO_*: tamanho do sprite relativo ao tamanho da célula.
 * - ATRASO_ANIMACAO: frames do game loop entre cada troca de quadro (Sprite.delayAnimacao).
 * @readonly
 */
const SPRITE = Object.freeze({
  PASTA: "imagens",
  PROPORCAO_LARGURA: 0.8,
  PROPORCAO_ALTURA: 1.2,
  ATRASO_ANIMACAO: 7,
});

/**
 * Parâmetros de movimento dos personagens.
 * - VELOCIDADE_*: pixels por segundo (a API aplica via Sprite.setVelocidade).
 * - MARGEM_COLISAO: pixels descontados de cada lado da célula na hitbox,
 *   para o contato entre personagens não ser "injusto" nas quinas.
 * @readonly
 */
const MOVIMENTO = Object.freeze({
  VELOCIDADE_JOGADOR: 200,
  VELOCIDADE_INIMIGO: 90,
  MARGEM_COLISAO: 6,
});

/**
 * Layout dos controles touch (faixa abaixo da área do mapa).
 * - ALTURA: altura da faixa em pixels, somada à altura do canvas.
 * - TAMANHO_DPAD / ESPACAMENTO: tamanho dos botões direcionais e folga entre eles.
 * @readonly
 */
const CONTROLES = Object.freeze({
  ALTURA: 210,
  TAMANHO_DPAD: 60,
  ESPACAMENTO: 4,
});
