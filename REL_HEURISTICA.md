# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): Geraldez Junior
- Projeto: RPG de Turnos · Painel: cadastro de jogadores e dos personagens de cada jogador (1:N)
- O que foi avaliado: frontend local (`frontend/` em http://localhost:5500, com o `backend/` em SQLite na porta 3000)
- Navegador: Google Chrome 159 (Lighthouse 13.8)

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: 100 / 100 ![Lighthouse antes](docs/s6/lighthouse-antes.png)
- Depois das correções: 100 / 100 ![Lighthouse depois](docs/s6/lighthouse-depois.png)

A nota já era 100, e mesmo assim os problemas 1, 2, 3 e 7 abaixo são de acessibilidade ou de SPA: o Lighthouse não testa foco depois de uma ação, nome dos botões repetidos nem aviso durante a requisição. Eles só apareceram no teste do teclado e na inspeção.

## Teste do teclado

- Consegui cadastrar um item só com o teclado? Sim. O Tab passa pelos links do topo, Nome, Nick, Cadastrar, Recarregar, Editar/Remover de cada linha e depois pelo formulário de personagens; Enter no campo envia o formulário.
- O foco é visível? Sim (o anel azul do Bootstrap aparece em todos os campos e botões).
- Depois de remover um item, o foco foi para: o `<body>`, ou seja, para lugar nenhum. O próximo Tab recomeçava do topo da página (problema 1). Depois da correção, o foco vai para o título "Lista de jogadores" / "Lista de personagens".

## Problema 1

- Onde: listas de jogadores e de personagens, botão "Remover"
- O que observei: removi um personagem pelo teclado (Tab até "Remover" + Enter). A linha some, aparece "Personagem removido." e o foco não aparece em lugar nenhum; o próximo Tab volta para o link "Jogadores", no topo da página
- Heurística violada: SPA (foco depois da ação) · WCAG 2.4.3 Ordem do foco (Operável)
- Gravidade: 3
- Correção proposta: dar `tabindex="-1"` ao título de cada lista e, depois de recarregar a lista, mandar o foco para ele com `.focus()`
- Evidência: ![Foco perdido depois de remover](docs/s6/p1.png)

## Problema 2

- Onde: botões "Editar" e "Remover" das duas tabelas
- O que observei: o leitor de tela anuncia "Editar, Remover, Editar, Remover, Editar, Remover": todos os botões têm o mesmo nome e não dizem de qual jogador ou personagem são. Quem não enxerga a tabela não sabe o que vai apagar
- Heurística violada: acessibilidade · WCAG 2.4.6 Cabeçalhos e rótulos (Operável) / 4.1.2 Nome, função, valor (Robusto)
- Gravidade: 3
- Correção proposta: `aria-label` com o item em cada botão: "Editar jogador joao123", "Remover personagem Merlin"
- Evidência: ![Botões com o mesmo nome](docs/s6/p2.png)

## Problema 3

- Onde: botão "Remover" (jogadores e personagens) e botão "Cadastrar"
- O que observei: com a rede lenta, cliquei em "Remover" e confirmei. Por 3 segundos nada muda: não aparece "Removendo…", a linha continua lá e o botão continua clicável (dá para clicar de novo). No "Cadastrar" o botão fica desabilitado, mas nenhum texto diz "Salvando…"
- Heurística violada: 1 (visibilidade do status do sistema) · SPA (estado de carregamento)
- Gravidade: 2
- Correção proposta: avisar "Removendo Merlin…" / "Salvando…" na região de avisos e desabilitar os botões da linha enquanto a requisição não volta
- Evidência: ![Nenhum aviso enquanto remove](docs/s6/p3.png)

## Problema 4

- Onde: campo "Nível" (personagem) e campo "Nick" (jogador)
- O que observei: o campo Nível aceita 0 ou 200 e o Nick aceita "ab"; o formulário é enviado e só a resposta da API avisa ("Nível deve ser um inteiro entre 1 e 100"). A dica embaixo do campo diz a regra, mas o campo não a aplica
- Heurística violada: 5 (prevenção de erros)
- Gravidade: 2
- Correção proposta: `min="1" max="100"` no Nível e `pattern="\w{3,20}"` + `maxlength="20"` no Nick, para o navegador barrar antes do envio
- Evidência: ![Nível 200 enviado](docs/s6/p4.png)

## Problema 5

- Onde: "Remover" de um jogador que ainda tem personagens
- O que observei: a tela pergunta "Remover o jogador joao123?"; eu confirmo e só então aparece "Jogador possui personagens; remova-os antes". Pediu uma decisão que eu não podia tomar
- Heurística violada: 5 (prevenção de erros)
- Gravidade: 2
- Correção proposta: a tabela já mostra a coluna "Personagens"; quando for maior que 0, desabilitar o "Remover" com a explicação, ou avisar antes de perguntar
- Evidência: ![Confirma e depois recusa](docs/s6/p5.png)

## Problema 6

- Onde: listas de jogadores e de personagens com o backend desligado
- O que observei: aparece "Não foi possível conectar à API. Ela está rodando na porta 3000?". "API" e "porta 3000" são termos de desenvolvedor; quem usa o painel não sabe o que fazer com isso
- Heurística violada: 9 (reconhecer, diagnosticar e sair do erro) / 2 (correspondência com o mundo real)
- Gravidade: 2
- Correção proposta: "O servidor não respondeu. Confira sua conexão e clique em Tentar de novo."; a dica da porta fica só no Console
- Evidência: ![Erro com jargão técnico](docs/s6/p6.png)

## Problema 7

- Onde: estrutura de títulos da página
- O que observei: a página tem dois títulos de primeiro nível ("Jogadores" e "Personagens") e o nome do sistema, "RPG de Turnos · Painel", não é título. Quem navega pelos títulos com o leitor de tela não ouve o nome da página
- Heurística violada: acessibilidade · WCAG 1.3.1 Informações e relações (Perceptível)
- Gravidade: 1
- Correção proposta: um único `<h1>` com o nome do sistema; "Jogadores" e "Personagens" viram `<h2>` e os títulos dos cards, `<h3>`
- Evidência: ![Dois h1](docs/s6/p7.png)

## Problema 8

- Onde: tabelas e título do formulário em modo de edição
- O que observei: as tabelas mostram a coluna "ID" e o formulário diz "Editando jogador #2". O número é o id do banco: não ajuda o usuário a reconhecer quem está editando
- Heurística violada: 8 (design estético e minimalista) / 6 (reconhecer em vez de lembrar)
- Gravidade: 1
- Correção proposta: "Editando jogador maria_x" (nick) / "Editando personagem Merlin"; tirar a coluna ID
- Evidência: ![Id no título da edição](docs/s6/p8.png)

## Problema 9

- Onde: coluna "HP / MP / ATQ / DEF" da lista de personagens
- O que observei: quatro números separados por barras, com siglas ("80 / 100 / 20 / 5"); só quem joga RPG sabe o que é cada sigla
- Heurística violada: 2 (correspondência com o mundo real)
- Gravidade: 1
- Correção proposta: quatro colunas com o nome por extenso (Vida, Mana, Ataque, Defesa), ou `<abbr title="Pontos de vida">HP</abbr>`
- Evidência: ![Siglas na tabela](docs/s6/p9.png)

## Problema 10

- Onde: avisos de sucesso ("Jogador "lia_c" cadastrado.", "Jogador removido.")
- O que observei: a mensagem de sucesso some sozinha em 4 segundos; quem desviou o olhar não vê a confirmação. E "Jogador removido." não diz qual jogador
- Heurística violada: 1 (visibilidade do status do sistema)
- Gravidade: 1
- Correção proposta: manter o aviso até a próxima ação (ou ao menos 8–10 s) e incluir o nome: "Jogador pedrinho removido."
- Evidência: ![Aviso logo depois do cadastro](docs/s6/p10a.png) ![O mesmo aviso 4 s depois](docs/s6/p10.png)

## Correções feitas

| Problema | O que mudei                                                                                                     | Commit  |
| -------- | --------------------------------------------------------------------------------------------------------------- | ------- |
| 1        | `tabindex="-1"` nos títulos das listas e `focarLista()` nas views, chamada pelo `main.js` depois de remover     | HASH_P1 |
| 2        | `aria-label` com o nick do jogador / nome do personagem nos botões Editar e Remover de cada linha               | HASH_P2 |

Conferido depois das correções: removendo pelo teclado, o foco vai para "Lista de personagens" / "Lista de jogadores" e o próximo Tab segue na lista; os botões anunciam "Editar jogador joao123", "Remover personagem Merlin" etc. Quando a remoção é recusada (409), a linha continua e o foco fica no próprio botão. Lighthouse continua em 100.

## Resumo

- Total de problemas: 10
- De gravidade 3 ou 4: 2 (problemas 1 e 2, os dois já corrigidos)
- De acessibilidade: 3 (1, 2 e 7) · Específicos de SPA: 2 (1 e 3)
- Os 3 que vou resolver no Projeto 2 (protótipo da próxima semana):
  1. Problema 3: sem "Salvando…"/"Removendo…" a tela parece travada em rede lenta e dá para clicar duas vezes em Remover
  2. Problema 4: a regra do nível e do nick já está escrita na dica; aplicar no campo evita uma ida à API só para receber erro
  3. Problema 5: pedir confirmação para uma remoção que vai ser recusada desperdiça a decisão do usuário; a tela já sabe quantos personagens o jogador tem
