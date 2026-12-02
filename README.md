# 💣 Bomberman

**Documentação do jogo Bomberman**, desenvolvido com base na biblioteca `JS_CG_2D_API`, utilizando conceitos de Computação Gráfica 2D e HTML5 Canvas.

## 📋 1. Sobre o projeto

O projeto consiste em uma versão minimalista do clássico jogo Bomberman, que combina primitivas geométricas para o cenário com sprites animadas para o jogador e os inimigos.

### Objetivos do jogo

- Destruir blocos quebráveis utilizando bombas.
- Eliminar todos os inimigos por meio das explosões.
- Evitar ser atingido pelas próprias explosões ou entrar em contato com os inimigos.

### Características principais

- Mapa em grade de **15 × 13 células**, com 40 pixels por célula (área de jogo de 600 × 520 px).
- Faixa de **controles touch** de 210 px abaixo do mapa, totalizando um canvas de **600 × 730 px**.
- Paredes fixas seguindo o padrão clássico (bordas e pilares em posições pares).
- Blocos quebráveis distribuídos aleatoriamente.
- Jogador controlado pelo teclado ou pelos botões touch, com sprites de caminhada nas quatro direções e animação de knockout.
- Movimento **deslizante** entre células: a lógica continua em grade, mas os personagens se deslocam suavemente em pixels.
- Inimigos com sprites animadas de caminhada e movimentação aleatória.
- Efeitos sonoros para o lançamento e a explosão das bombas e para a morte do jogador.
- Bombas com fusível e explosão em formato de cruz (uma bomba por vez e alcance de uma célula, configuráveis).
- Pausa com a tecla `P`.
- Condições de vitória e derrota.
- Reinício da partida utilizando a tecla `R` ou o botão **REINICIAR**.
- Menu inicial com botão para começar.
- Jogável em celulares e tablets, por meio dos botões na tela.

## 🚀 2. Como executar

### Passo 1 — Abrir o projeto

Abra o arquivo `index.html`, localizado na pasta `bomberman`, diretamente no navegador.

Alternativamente, utilize a galeria principal do projeto: abra o `index.html` da raiz e selecione o card **Bomberman**.

### Passo 2 — Abrir o menu

Use o botão **JOGAR** ou pressione `Enter` para iniciar uma partida.

### Passo 3 — Controles

| Teclado | Botão touch | Ação |
|---|---|---|
| Setas ou `W`, `A`, `S`, `D` | ▲ ▼ ◀ ▶ | Movimentar o jogador |
| `Espaço` | BOMBA | Plantar uma bomba |
| `P` | PAUSA | Pausar / continuar |
| `R` | REINICIAR | Reiniciar a partida |
| `Alt + F` | — | Alternar para tela cheia |

Os botões touch aparecem na faixa abaixo do mapa assim que a partida começa. Eles aceitam vários toques ao mesmo tempo (por exemplo, segurar uma direção e tocar na bomba).

### Executando no Android

O jogo é HTML5 puro e roda em qualquer navegador moderno, mas **abrir o `index.html` direto pelo gerenciador de arquivos não funciona** no Chrome: ele usa um endereço `content://` e não consegue carregar os demais scripts, imagens e sons. Alternativas:

- **Servidor local no celular:** com o Termux, entre na pasta do jogo e execute `python -m http.server 8000`; depois abra `http://localhost:8000/` no navegador.
- **Servidor no computador:** execute `python -m http.server` na pasta do jogo e acesse `http://IP-DO-PC:8000/` pelo celular, na mesma rede Wi-Fi.
- **Hospedagem online:** publique a pasta em um serviço como GitHub Pages ou Netlify.

Recomenda-se usar o celular na **vertical**, pois na horizontal o canvas é reduzido para caber na altura da tela.

## 📁 3. Estrutura de arquivos

```text
bomberman/
├── index.html         # Carrega a API e os scripts do jogo
├── js_cg_2d_api.js    # Biblioteca JS_CG_2D_API (Sprite, BotaoTouch, EfeitosSonoros...)
├── constants.js       # Constantes TILE, COR, SPRITE, MOVIMENTO e CONTROLES
├── Celula.js          # Representação de posição (coluna, linha)
├── DesenhoGrade.js    # Helpers de desenho reutilizáveis
├── Mapa.js            # Geração e consulta do terreno
├── Bomba.js           # Fusível, explosão e dano
├── EntidadeGrade.js   # Base de Jogador e Inimigo (Sprite + movimento entre células)
├── Inimigo.js         # Inteligência de movimentação
├── Jogador.js         # Entrada de movimento, direção, animação e estado de vida
├── imagens/           # Sprites do jogador e de caminhada dos inimigos
├── sons/              # Efeitos sonoros do jogo
├── bomberman.js       # Classe principal e orquestração do jogo
└── DOCUMENTACAO.txt   # Documentação original
```

### Ordem de carregamento dos scripts

A ordem de carregamento no `index.html` é importante devido às dependências entre as classes.

1. `js_cg_2d_api.js` — biblioteca externa.
2. `constants.js`
3. `Celula.js`
4. `DesenhoGrade.js`
5. `Mapa.js`
6. `Bomba.js`
7. `EntidadeGrade.js` — estende `Sprite` da API; precisa vir antes de `Inimigo` e `Jogador`.
8. `Inimigo.js`
9. `Jogador.js`
10. `bomberman.js` — classe principal, carregada por último por utilizar todas as classes anteriores.

## 🏗️ 4. Princípios de design aplicados

### SOLID

- **S — Single Responsibility Principle (Responsabilidade Única):** cada classe possui uma responsabilidade específica.
  - `Mapa`: gerenciamento do terreno.
  - `Bomba`: gerenciamento das bombas e explosões.
  - `EntidadeGrade`: união do `Sprite` da API com a posição lógica em células e o deslize entre elas.
  - `Inimigo`: escolha da próxima célula dos inimigos.
  - `Jogador`: intenção de movimento, direção, animação e estado de vida.
  - `Bomberman`: regras gerais, entrada (teclado e touch) e HUD.
- **O, L, I e D:** princípios mantidos de maneira simples, considerando o escopo pequeno e didático do projeto.

### DRY (Don't Repeat Yourself)

- A classe `DesenhoGrade` centraliza a conversão de coordenadas de células para pixels e o desenho de células, evitando repetir código para desenhar retângulos e pontos.
- A classe `EntidadeGrade` concentra o movimento entre células, a hitbox e a animação, que são compartilhados por `Jogador` e `Inimigo`.

### KISS (Keep It Simple)

- Não utiliza módulos ES (`import`/`export`).
- Não necessita de ferramentas de build.
- As sprites ficam na pasta `imagens/` do jogo.
- Utiliza scripts tradicionais por meio de tags `<script>`, seguindo o mesmo padrão dos demais exemplos da API.

### Uso dos recursos da API

Sempre que a `JS_CG_2D_API` oferece um recurso pronto, ele é utilizado em vez de código próprio:

| Recurso da API | Uso no jogo |
|---|---|
| `Sprite` | Base de `EntidadeGrade` (posição, velocidade e animação) |
| `carregarFrames()` | Carregamento das sprites do jogador e dos inimigos |
| `desenharSprite()` | Desenho do jogador e dos inimigos |
| `setVelocidade()` / `Sprite.atualizar()` | Deslize entre as células |
| `colisao()` | Contato entre jogador e inimigos (via `getBordas()`) |
| `BotaoTouch` / `criarBotaoTouch()` | Controles touch e área do botão JOGAR |
| `EfeitosSonoros` | Efeitos sonoros |
| `empilhar()` / `desempilhar()` | Estado do contexto ao centralizar textos |

## ⚙️ 5. Desenvolvimento e funcionamento

### 5.1. Base no Canvas — JS_CG_2D_API

A classe principal `Bomberman` estende `JS_CG_2D_API` e implementa os seguintes métodos:

- `acaoAoIniciar()`: configura o estado inicial do jogo.
- `atualizar(dt)`: executa a lógica do jogo a cada frame, utilizando `dt` como delta time, em segundos.
- `desenhar()`: realiza a renderização dos elementos visuais.
- `teclaPressionada()` e `teclaLiberada()`: tratam os eventos de entrada do teclado e dos botões touch.
- `cliqueDoMouse()` e `movimentoDoMouse()`: tratam o clique no botão **JOGAR** do menu e o destaque ao passar o mouse.

Os botões touch da API simulam teclas enviando apenas a propriedade `key`, enquanto o teclado real envia `code`. Por isso, os tratadores de teclado usam `e.code ?? e.key`, e o restante do jogo não precisa distinguir a origem da entrada.

### 5.2. Modelo de grade — Celula e constants

A lógica do jogo acontece em células discretas, representadas pelas coordenadas `(col, row)`. Visualmente, os personagens deslizam em pixels até a célula de destino, mas as decisões (colisão com paredes, bombas e explosões) continuam sendo tomadas na grade.

A constante `TILE` define os tipos de terreno:

| Constante | Valor | Descrição |
|---|---:|---|
| `VAZIO` | 0 | Espaço livre |
| `FIXO` | 1 | Parede não destrutível |
| `QUEBRAVEL` | 2 | Bloco destrutível |

As demais constantes de `constants.js`:

| Constante | Descrição |
|---|---|
| `COR` | Cores do cenário, bombas, explosões, textos e do painel de controles |
| `SPRITE` | Pasta das imagens, proporção do sprite em relação à célula (0,8 × 1,2) e atraso entre quadros da animação |
| `MOVIMENTO` | Velocidade do jogador (200 px/s) e dos inimigos (90 px/s) e margem da hitbox (6 px) |
| `CONTROLES` | Altura da faixa touch (210 px), tamanho dos botões direcionais (60 px) e espaçamento entre eles |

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

### 5.4. Entidades em grade — EntidadeGrade.js

Classe base de `Jogador` e `Inimigo`. Estende o `Sprite` da API e une a imagem animada com a posição lógica (`Celula`).

- O sprite tem 80% da largura e 120% da altura da célula, posicionado com os "pés" na base dela.
- `podeIr()`: verifica se a célula vizinha é caminhável e não está bloqueada por uma bomba.
- `iniciarPasso()`: define a célula de destino e o ponto, em pixels, onde o sprite deve chegar.
- `atualizarMovimento(dt)`: calcula o deslocamento a partir da velocidade e de `dt`, limitado à distância restante (o sprite nunca ultrapassa o destino), aplica com `setVelocidade()` e avança a animação com `Sprite.atualizar()`.
- A **célula lógica** (`pos`) passa a ser a de destino quando o sprite ultrapassa a metade do caminho.
- `ehOposto()` e `inverterPasso()`: permitem voltar no meio de um passo.
- `getBordas()`: hitbox quadrada, do tamanho da célula menos a margem de 6 px de cada lado, posicionada sob os pés do sprite. Acompanha o deslize e é usada por `colisao()` da API.
- `interromperMovimento()` e `reiniciarAnimacao()`: param o sprite no lugar e voltam ao primeiro quadro.

### 5.5. Jogador — Jogador.js

O jogador é controlado pelas teclas direcionais, pelo padrão WASD ou pelos botões touch.

Características:

- Com o jogador parado, uma tecla de direção faz o personagem virar e, se a célula vizinha estiver livre, iniciar um passo.
- Enquanto a tecla é mantida, os passos se encadeiam sem reiniciar a animação, deixando a caminhada contínua.
- Pressionar a direção oposta durante um passo faz o personagem voltar para a célula de origem.
- Só se movimenta para células caminháveis e que não estejam bloqueadas por bombas sólidas.
- Possui sprites de caminhada para as quatro direções (3 quadros cada) e de knockout (7 quadros).
- O método `criarBomba(alcance)` instancia uma nova bomba na posição atual do jogador.
- O método `morrer()` interrompe o movimento, toca o som de morte e inicia a animação de knockout, que é avançada uma única vez por `atualizarAnimacao()` e para no último quadro.

### 5.6. Bombas — Bomba.js

As bombas possuem um ciclo de vida dividido em três etapas:

1. **Fusível (`tempoFusivel`, 2,2 s):** a bomba permanece sólida e bloqueia a passagem dos personagens.
2. **Explosão:** após o término do fusível, ocorre uma explosão em formato de cruz, nas direções cima, baixo, esquerda e direita, respeitando o alcance configurado.
3. **Finalização (`tempoExplosao`, 0,45 s):** após o tempo de duração da explosão, a bomba é marcada como finalizada e removida pelo jogo.

**Regras de explosão:**

- A explosão se propaga até atingir uma parede ou alcançar a distância máxima configurada.
- Ao atingir um bloco `QUEBRAVEL`, ele é destruído e a propagação naquela direção é interrompida.

**Principais métodos:**

- `solidaEm()`: verifica se a bomba bloqueia determinada posição.
- `atinge()`: verifica se uma posição foi atingida pela explosão.
- `desenhar()`: realiza a representação visual da bomba e da explosão.

### 5.7. Inimigos — Inimigo.js

Os inimigos possuem movimentação aleatória em grade e deslizam entre as células com a mesma lógica do jogador (`EntidadeGrade`).

Características:

- Utilizam seis sprites de caminhada em sequência, animadas enquanto se deslocam.
- Ao chegar em uma célula, escolhem imediatamente a próxima.
- Preferem manter a direção atual (cerca de 75% das vezes) quando ela continua válida; caso contrário, escolhem aleatoriamente entre as direções livres.
- Param se não houver nenhuma direção livre.
- Evitam paredes, blocos e bombas sólidas.
- São eliminados quando sua célula lógica é atingida por uma explosão.
- Eliminam o jogador quando suas hitboxes se sobrepõem (`colisao()` da API).

### 5.8. Controles touch

Os controles ficam na faixa de 210 px abaixo do mapa e são criados em `iniciarJogo()` (apenas uma vez), por meio de `criarBotaoTouch()` da API.

| Botão | Posição | Tecla simulada |
|---|---|---|
| ▲ ▼ ◀ ▶ | Esquerda (D-pad) | `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight` |
| PAUSA | Centro | `KeyP` |
| REINICIAR | Centro | `KeyR` |
| BOMBA | Direita | `Space` |

Como cada botão simula uma tecla (`teclaAssociada`), `Jogador` e as regras do jogo não precisam saber se a entrada veio do teclado ou da tela. A API cuida da detecção de toques (inclusive multitoque), do desenho dos botões a cada frame e da vibração ao tocar. O jogo apenas define posição, cores e rótulos.

O botão **JOGAR** do menu usa um `BotaoTouch` somente para o teste de área (`contem()` / `foiClicado()`), sem ser registrado na tela.

### 5.9. Orquestração — bomberman.js

A classe principal é responsável por coordenar as entidades e controlar o funcionamento geral do jogo.

**Inicialização (`acaoAoIniciar()` / `resetarJogo()`):**

- Define os parâmetros do jogo, a altura da área do mapa (`alturaJogo`) e carrega sons e animações (uma única vez).
- Gera um novo mapa.
- Cria o jogador na posição `(1, 1)`.
- Instancia três inimigos em células livres a pelo menos 6 células (distância em linhas + colunas) da área inicial.
- `iniciarJogo()` reinicia a partida, cria os botões touch e sai do menu.

**Atualização (`atualizar(dt)`):**

Nada é atualizado enquanto o jogo está no menu ou pausado. Se o jogador morreu, apenas a animação de knockout avança; se houve vitória, a lógica é congelada. Caso contrário, a cada frame:

1. Atualização da movimentação do jogador.
2. Atualização da movimentação dos inimigos.
3. Atualização das bombas e remoção das que foram finalizadas.
4. Verificação dos danos causados pelas explosões e pelo contato com inimigos.
5. Verificação das condições de vitória e derrota.

**Renderização (`desenhar()`):**

A renderização segue a seguinte ordem:

1. Limpeza do fundo da tela.
2. Painel da faixa de controles.
3. Desenho do mapa.
4. Desenho das bombas.
5. Desenho do jogador (`desenharSprite`).
6. Desenho dos inimigos (`desenharSprite`).
7. HUD (informações na tela) e, se necessário, a camada de pausa.
8. Botões touch, desenhados automaticamente pela API por cima de tudo.

Antes de a partida começar, `desenhar()` exibe apenas o menu inicial.

**Pausa:** a tecla `P` (ou o botão PAUSA) alterna a pausa enquanto o jogador está vivo e a partida não terminou. Ao pausar, o estado das teclas é zerado.

### 5.10. Efeitos sonoros

Os arquivos da pasta `sons/` são registrados com `EfeitosSonoros.carregarSom()` e tocados no evento correspondente:

- `bomb_launch.mp3`: plantio válido de uma bomba.
- `bomb_explosion.mp3`: detonação de uma bomba.
- `death.mp3`: morte do jogador.

### 5.11. Regras de fim de jogo

**Derrota:**
- O jogador é atingido por uma explosão.
- O jogador entra em contato com um inimigo.

**Vitória:**
- Todos os inimigos são eliminados.

Em ambos os casos, pressione `R` (ou toque em **REINICIAR**) para reiniciar a partida.

## 🔄 6. Fluxo de execução por frame

O funcionamento geral do jogo pode ser representado pelo seguinte fluxo:

```text
[TECLADO / BOTÕES TOUCH]
    │
    ├── Atualiza estado das teclas
    ├── Planta bomba (Espaço)
    ├── Pausa (P)
    └── Reinicia partida (R)
          │
          ▼
    atualizar(dt)   (ignorado no menu e na pausa)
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
                          ├── painel de controles
                          ├── mapa.desenhar
                          ├── bombas.desenhar
                          ├── desenharSprite(jogador)
                          ├── desenharSprite(inimigos)
                          ├── HUD (textos) e pausa
                          └── botões touch (desenhados pela API)
```

## 🔧 7. Parâmetros configuráveis

Os principais parâmetros podem ser ajustados em `bomberman.js`, dentro do método `acaoAoIniciar()`.

| Parâmetro | Valor atual | Descrição |
|---|---:|---|
| `COLS` / `ROWS` | 15 / 13 | Dimensões do mapa em células |
| `CELULA` | 40 | Tamanho de cada célula em pixels |
| `MAX_BOMBAS` | 1 | Quantidade máxima de bombas ativas simultaneamente |
| `ALCANCE` | 1 | Alcance das explosões em células |
| `QTD_INIMIGOS` | 3 | Quantidade de inimigos por partida |

As velocidades, a margem da hitbox, o tamanho dos sprites e o layout dos controles touch ficam em `constants.js` (`MOVIMENTO`, `SPRITE` e `CONTROLES`). Ao alterar `CONTROLES.ALTURA`, o canvas se ajusta automaticamente, pois sua altura é calculada a partir dela.

### Probabilidade de blocos quebráveis

No método `Mapa.gerar(chanceQuebravel)`, o parâmetro `chanceQuebravel` controla a probabilidade de geração de blocos quebráveis nas células disponíveis. O jogo utiliza `0.5` em `resetarJogo()`.

Exemplo:

- `0.5`: aproximadamente 50% de chance de uma célula disponível receber um bloco quebrável.

## 🎨 8. Elementos visuais e cores

O cenário utiliza primitivas geométricas, e os personagens utilizam sprites.

| Elemento | Representação |
|---|---|
| Fundo | Tom escuro azulado |
| Parede fixa | Cinza |
| Bloco quebrável | Bege / marrom claro |
| Jogador | Sprites de caminhada direcionais e animação de knockout |
| Inimigo | Sprite animada de caminhada |
| Bomba | Preto / cinza escuro com ponto de pavio |
| Explosão | Amarelo |
| Faixa de controles | Painel azul escuro com botões translúcidos (bomba em vermelho) |

## 💡 9. Melhorias futuras

As seguintes funcionalidades são possibilidades de evolução do projeto e ainda não foram implementadas:

- **Power-ups:** itens que aumentam a quantidade de bombas, o alcance das explosões ou a velocidade do jogador.
- **Bombas simultâneas:** ampliação da quantidade de bombas disponíveis por padrão.
- **Sistema de fases:** criação de diferentes mapas e níveis de dificuldade.
- **Menu centralizado:** o menu é desenhado na área de 600 × 520 px e não ocupa o centro do canvas com a faixa de controles.

---

**Projeto desenvolvido com JavaScript, HTML5 Canvas e a biblioteca JS_CG_2D_API.**
