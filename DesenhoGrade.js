/**
 * Utilitário de desenho na grade.
 * Responsabilidade: converter células em pixels e desenhar primitivas comuns.
 */
class DesenhoGrade {
  static px(col, row, tamanhoCelula) {
    return { x: col * tamanhoCelula, y: row * tamanhoCelula };
  }

  static celula(api, col, row, tamanhoCelula, cor, margem = 1) {
    const { x, y } = DesenhoGrade.px(col, row, tamanhoCelula);
    api.preenchimento(cor);
    api.retangulo(
      x + margem,
      y + margem,
      tamanhoCelula - margem * 2,
      tamanhoCelula - margem * 2,
      Estilo.PREENCHIDO,
    );
  }

  static agente(api, col, row, tamanhoCelula, corCorpo, corPonto) {
    DesenhoGrade.celula(api, col, row, tamanhoCelula, corCorpo, 4);
    const { x, y } = DesenhoGrade.px(col, row, tamanhoCelula);
    api.preenchimento(corPonto);
    api.ponto(x + tamanhoCelula / 2, y + tamanhoCelula / 2, 5);
  }
}
