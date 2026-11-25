# 💣 Bomberman

**Documentação do jogo Bomberman**, desenvolvido com base na biblioteca `JS_CG_2D_API`, utilizando conceitos de Computação Gráfica 2D e HTML5 Canvas.

## 📋 1. Sobre o projeto

O projeto consiste em uma versão minimalista do clássico jogo Bomberman, que combina primitivas geométricas para o cenário com sprites animadas para o jogador.

### Objetivos do jogo

- Destruir blocos quebráveis utilizando bombas.
- Eliminar todos os inimigos por meio das explosões.
- Evitar ser atingido pelas próprias explosões ou entrar em contato com os inimigos.

### Características principais

- Mapa em grade de **15 × 13 células**, com 40 pixels por célula.
- Paredes fixas seguindo o padrão clássico (bordas e pilares em posições pares).
- Blocos quebráveis distribuídos aleatoriamente.
- Jogador controlado pelo teclado, com sprites de caminhada nas quatro direções e animação de knockout.
- Inimigos com sprites animadas de caminhada e movimentação aleatória.
- Efeitos sonoros para a abertura, o lançamento e a explosão das bombas e a morte do jogador.
- Bombas com fusível e explosão em formato de cruz, com alcance de duas células.
- Condições de vitória e derrota.
- Reinício da partida utilizando a tecla `R`.
- Menu inicial com botão para começar e controles na tela.

## 🚀 2. Como executar

### Passo 1 — Abrir o projeto

Abra o arquivo `index.html`, localizado na pasta `bomberman`, diretamente no navegador.

Alternativamente, utilize a galeria principal do projeto: abra o `index.html` da raiz e selecione o card **Bomberman**.

### Passo 2 — Abrir o menu

Use o botão **JOGAR** ou pressione `Enter` para iniciar uma partida.

### Passo 3 — Controles

| Tecla | Ação |
|---|---|
| Setas ou `W`, `A`, `S`, `D` | Movimentar o jogador |
| `Espaço` | Plantar uma bomba |
| `R` | Reiniciar a partida |
| `Alt + F` | Alternar para tela cheia |

## 📁 3. Estrutura de arquivos

```text
bomberman/
├── index.html        # Carrega a API e os scripts do jogo
├── constants.js      # Constantes TILE (tipos de tile) e COR (cores)
├── Celula.js         # Representação de posição (coluna, linha)
├── DesenhoGrade.js   # Helpers de desenho reutilizáveis
├── Mapa.js           # Geração e consulta do terreno
├── Bomba.js          # Fusível, explosão e dano
├── Inimigo.js        # Inteligência de movimentação
├── Jogador.js        # Movimento e estado de vida do jogador
├── imagens/          # Sprites do jogador e de caminhada dos inimigos
├── sons/             # Efeitos sonoros do jogo
├── bomberman.js      # Classe principal e orquestração do jogo
└── DOCUMENTACAO.txt  # Documentação original
```

### Ordem de carregamento dos scripts

A ordem de carregamento no `index.html` é importante devido às dependências entre as classes.

1. `js_cg_2d_api.js` — biblioteca externa.
2. `constants.js`
3. `Celula.js`
4. `DesenhoGrade.js`
5. `Mapa.js`
6. `Bomba.js`
7. `Inimigo.js`
8. `Jogador.js`
9. `bomberman.js` — classe principal, carregada por último por utilizar todas as classes anteriores.

## 🏗️ 4. Princípios de design aplicados

### SOLID

- **S — Single Responsibility Principle (Responsabilidade Única):** cada classe possui uma responsabilidade específica.
  - `Mapa`: gerenciamento do terreno.
  - `Bomba`: gerenciamento das bombas e explosões.
  - `Inimigo`: movimentação e inteligência dos inimigos.
  - `Jogador`: controle e estado do jogador.
  - `Bomberman`: regras gerais, entrada de teclado e HUD.
- **O, L, I e D:** princípios mantidos de maneira simples, considerando o escopo pequeno e didático do projeto.

### DRY (Don't Repeat Yourself)

A classe `DesenhoGrade` centraliza a conversão de coordenadas de células para pixels e os métodos de desenho de células e entidades.

Dessa forma, as demais classes reutilizam esses métodos, evitando a repetição de código para desenhar retângulos e pontos.

### KISS (Keep It Simple)

- Não utiliza módulos ES (`import`/`export`).
- Não necessita de ferramentas de build.
- As sprites do jogador ficam na pasta `imagens/` do jogo.
- Utiliza scripts tradicionais por meio de tags `<script>`, seguindo o mesmo padrão dos demais exemplos da API.

## ⚙️ 5. Desenvolvimento e funcionamento

### 5.1. Base no Canvas — JS_CG_2D_API

A classe principal `Bomberman` estende `JS_CG_2D_API` e implementa os seguintes métodos:

- `acaoAoIniciar()`: configura o estado inicial do jogo.
- `atualizar(dt)`: executa a lógica do jogo a cada frame, utilizando `dt` como delta time, em segundos.
- `desenhar()`: realiza a renderização dos elementos visuais.
- `teclaPressionada()` e `teclaLiberada()`: tratam os eventos de entrada do teclado.

### 5.2. Modelo de grade — Celula e constants

Toda a movimentação acontece em células discretas, representadas pelas coordenadas `(col, row)`, em vez de utilizar posições livres em pixels.

A constante `TILE` define os tipos de terreno:

| Constante | Valor | Descrição |
|---|---:|---|
| `VAZIO` | 0 | Espaço livre |
| `FIXO` | 1 | Parede não destrutível |
| `QUEBRAVEL` | 2 | Bloco destrutível |

A constante `COR` define as cores utilizadas na representação visual do cenário, jogador, inimigos, bombas e explosões.

### 5.3. Mapa — Mapa.js

A geração do mapa acontece por meio do método `gerar()`:

- As bordas e os pilares localizados em posições de coluna e linha pares são definidos como `TILE.FIXO`.
- As demais células recebem aleatoriamente os tipos `TILE.QUEBRAVEL` ou `TILE.VAZIO`.
- A área inicial do jogador, na posição `(1, 1)`, é liberada em formato de L, garantindo três células livres.

**Principais métodos:**

- `dentro()`: verifica se uma posição está dentro dos limites do mapa.
- `get()`: consulta o tipo de uma célula.
- `set()`: altera o tipo de uma célula.
- `caminhavel()`: verifica se uma célula permite movimentação.
- `celulasLivres()`: consulta as células disponíveis.
- `desenhar()`: renderiza as paredes fixas e os blocos quebráveis.

### 5.4. Jogador — Jogador.js

O jogador é controlado pelas teclas direcionais ou pelo padrão WASD.

Características:

- Utiliza um sistema de cooldown entre os movimentos.
- Só pode se movimentar para células caminháveis e que não estejam bloqueadas por bombas sólidas.
- O método `criarBomba(alcance)` instancia uma nova bomba na posição atual do jogador.
- O método `desenhar()` exibe as sprites de caminhada de acordo com a direção e a sequência de knockout quando o jogador morre.

### 5.5. Bombas — Bomba.js

As bombas possuem um ciclo de vida dividido em três etapas:

1. **Fusível (`tempoFusivel`):** a bomba permanece sólida e bloqueia a passagem dos personagens.
2. **Explosão:** após o término do fusível, ocorre uma explosão em formato de cruz, nas direções cima, baixo, esquerda e direita, respeitando o alcance configurado.
3. **Finalização (`tempoExplosao`):** após o tempo de duração da explosão, a bomba é marcada como finalizada e removida pelo jogo.

**Regras de explosão:**

- A explosão se propaga até atingir uma parede ou alcançar a distância máxima configurada.
- Ao atingir um bloco `QUEBRAVEL`, ele é destruído e a propagação naquela direção é interrompida.

**Principais métodos:**

- `solidaEm()`: verifica se a bomba bloqueia determinada posição.
- `atinge()`: verifica se uma posição foi atingida pela explosão.
- `desenhar()`: realiza a representação visual da bomba e da explosão.

### 5.6. Inimigos — Inimigo.js

Os inimigos possuem movimentação aleatória e utilizam intervalos de tempo entre cada movimento.

Características:

- Utilizam seis sprites de caminhada em sequência, animadas enquanto se deslocam.
- Escolhem uma direção válida a cada intervalo de movimentação.
- Preferem manter a direção atual, mas podem mudar aleatoriamente.
- Evitam paredes e bombas sólidas.
- São eliminados quando ocupam uma célula atingida por uma explosão.
- Eliminam o jogador quando entram em contato com ele, ocupando a mesma célula.

### 5.7. Orquestração — bomberman.js

A classe principal é responsável por coordenar as entidades e controlar o funcionamento geral do jogo.

**Inicialização (`acaoAoIniciar()` / `resetarJogo()`):**

- Gera um novo mapa.
- Cria o jogador na posição `(1, 1)`.
- Instancia três inimigos em posições afastadas da área inicial.

**Atualização (`atualizar(dt)`):**

A cada frame, são executadas as seguintes operações:

1. Atualização da movimentação do jogador.
2. Atualização da movimentação dos inimigos.
3. Atualização das bombas e remoção das que foram finalizadas.
4. Verificação dos danos causados pelas explosões e pelo contato com inimigos.
5. Verificação das condições de vitória e derrota.

**Renderização (`desenhar()`):**

A renderização segue a seguinte ordem:

1. Limpeza do fundo da tela.
2. Desenho do mapa.
3. Desenho das bombas.
4. Desenho do jogador.
5. Desenho dos inimigos.
6. Renderização do HUD (informações na tela).

### 5.8. Efeitos sonoros

Os arquivos da pasta `sons/` são registrados com `EfeitosSonoros.carregarSom()` e tocados no evento correspondente:

- `opening.mp3`: início da partida.
- `bomb_launch.mp3`: plantio válido de uma bomba.
- `bomb_explosion.mp3`: detonação de uma bomba.
- `death.mp3`: primeira vez que o jogador morre na partida.

### 5.9. Regras de fim de jogo

**Derrota:**
- O jogador é atingido por uma explosão.
- O jogador entra em contato com um inimigo.

**Vitória:**
- Todos os inimigos são eliminados.

Em ambos os casos, pressione `R` para reiniciar a partida.

## 🔄 6. Fluxo de execução por frame

O funcionamento geral do jogo pode ser representado pelo seguinte fluxo:

```text
[TECLADO]
    │
    ├── Atualiza estado das teclas
    ├── Planta bomba
    └── Reinicia partida
          │
          ▼
    atualizar(dt)
          │
          ├── Jogador.atualizar(...)
          │
          ├── Inimigo.atualizar(...)
          │       (para cada inimigo)
          │
          ├── Bomba.atualizar(...)
          │       (para cada bomba)
          │
          └── _checarDanos()
                  │
                  ├── Remove inimigos atingidos
                  ├── Elimina jogador se explodido ou tocado
                  └── Marca vitória se não restarem inimigos
                          │
                          ▼
                      desenhar()
                          │
                          ├── limparTela
                          ├── mapa.desenhar
                          ├── bombas.desenhar
                          ├── jogador.desenhar
                          ├── inimigos.desenhar
                          └── HUD (textos)
```

## 🔧 7. Parâmetros configuráveis

Os principais parâmetros podem ser ajustados em `bomberman.js`, dentro do método `acaoAoIniciar()`.

| Parâmetro | Descrição |
|---|---|
| `COLS` / `ROWS` | Dimensões do mapa em células |
| `CELULA` | Tamanho de cada célula em pixels |
| `MAX_BOMBAS` | Quantidade máxima de bombas ativas simultaneamente |
| `ALCANCE` | Alcance das explosões em células |
| `QTD_INIMIGOS` | Quantidade de inimigos por partida |

### Probabilidade de blocos quebráveis

No método `Mapa.gerar(chanceQuebravel)`, o parâmetro `chanceQuebravel` controla a probabilidade de geração de blocos quebráveis nas células disponíveis.

Exemplo:

- `0.5`: aproximadamente 50% de chance de uma célula disponível receber um bloco quebrável.

## 🎨 8. Elementos visuais e cores

O jogo utiliza uma representação visual minimalista, baseada exclusivamente em primitivas geométricas.

| Elemento | Representação |
|---|---|
| Fundo | Tom escuro azulado |
| Parede fixa | Cinza |
| Bloco quebrável | Bege / marrom claro |
| Jogador | Sprites de caminhada direcionais e animação de knockout |
| Inimigo | Sprite animada de caminhada |
| Bomba | Preto / cinza escuro com ponto de pavio |
| Explosão | Amarelo |

## 💡 9. Melhorias futuras

As seguintes funcionalidades são possibilidades de evolução do projeto e ainda não foram implementadas:

- **Power-ups:** itens que aumentam a quantidade de bombas, o alcance das explosões ou a velocidade do jogador.
- **Bombas simultâneas:** ampliação da quantidade de bombas disponíveis por padrão.
- **Controles para dispositivos móveis:** implementação de controles touch utilizando `BotaoTouch`.
- **Sistema de fases:** criação de diferentes mapas e níveis de dificuldade.

---

**Projeto desenvolvido com JavaScript, HTML5 Canvas e a biblioteca JS_CG_2D_API.**
