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
  FUNDO_PAUSA: "rgba(15, 23, 42, 0.72)",
});
