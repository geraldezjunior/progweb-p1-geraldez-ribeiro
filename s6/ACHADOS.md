# S6 · Parte A — Achados no painel de clientes

Avaliador(a): Geraldez Junior

| #   | Onde                         | O que observei                                                                                               | Heurística                         | Gravidade (0–4) | Resolvido em |
| --- | ---------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------- | --------------- | ------------ |
| 1   | Botão de salvar              | Está escrito "POST"                                                                                          | 2 (mundo real)                     | 3               | Conserto 3   |
| 2   | Título da página             | Aparece "SISBANK :: MÓDULO CAD_CLI v0.3", jargão de sistema em vez do nome da tela                           | 2 (mundo real)                     | 2               | Conserto 1   |
| 3   | Campos do formulário         | Os campos só têm "nm_cliente", "nr_doc" e "ds_email" escritos dentro, que somem ao digitar                   | 6 (reconhecer em vez de lembrar)   | 3               | Conserto 3   |
| 4   | Campo do CPF                 | Nada diz que o CPF deve ter só números; digitei "111.222.333-44" e recebi erro                               | 10 (ajuda e documentação)          | 3               | Conserto 3   |
| 5   | Mensagem de erro             | Aparece "Erro 422", minúsculo, rosa-claro, no canto de baixo à direita, e some em 2 segundos                 | 9 (reconhecer e sair do erro)      | 4               | Conserto 3   |
| 6   | Erro de CPF repetido         | Com um CPF que já existe aparece só "Erro 409", sem dizer que o CPF já é de outro cliente                    | 9 (reconhecer e sair do erro)      | 3               | Conserto 3   |
| 7   | Ao clicar em POST            | Por quase 1 segundo nada acontece: sem "Salvando…", botão continua clicável                                  | 1 (visibilidade do status)         | 3               | Conserto 3   |
| 8   | Depois de salvar             | O formulário esvazia e nenhuma mensagem confirma que o cliente foi salvo                                     | 1 (visibilidade do status)         | 2               | Conserto 3   |
| 9   | Ao abrir a página            | A tabela fica vazia por um instante, sem "Carregando…"                                                       | 1 (visibilidade do status)         | 2               | Conserto 3   |
| 10  | Remover (✕)                  | Um clique no ✕ apaga o cliente na hora, sem pedir confirmação                                                | 5 (prevenção de erros)             | 4               | Conserto 3   |
| 11  | Cores dos botões             | Salvar é vermelho e remover (✕) é verde: o contrário da convenção                                            | 4 (consistência e padrões)         | 3               | Conserto 3   |
| 12  | Editar ("alt")               | O link de editar se chama "alt", minúsculo e verde-claro                                                     | 2 (mundo real)                     | 2               | Conserto 3   |
| 13  | Modo de edição               | Depois de clicar em "alt" a tela não muda de título nem de botão; não dá para saber que estou editando       | 6 (reconhecer em vez de lembrar)   | 3               | Conserto 3   |
| 14  | Modo de edição               | Não existe botão para cancelar a edição                                                                      | 3 (controle e liberdade)           | 3               | Conserto 3   |
| 15  | Cabeçalho                    | Aparece "store v0.3 \| req: 1 \| env=dev \| build 2026-11", que só interessa ao desenvolvedor                | 8 (estético e minimalista)         | 1               | Conserto 3   |
| 16  | Tabela                       | Colunas "id", "nm", "doc": abreviações de banco de dados; CPF sem pontos nem traço                           | 2 (mundo real)                     | 2               | Conserto 3   |
| 17  | Textos em geral              | Cinza-claro sobre branco, letras de 10 a 13 px: difícil de ler                                               | Acessibilidade (contraste)         | 3               | Conserto 2   |
| 18  | Navegação pelo teclado       | Não dá para ver onde está o foco                                                                             | Acessibilidade (foco visível)      | 4               | Conserto 2   |
| 19  | Navegação pelo teclado       | O Tab nunca chega no POST nem no ✕; Enter dentro do campo não envia: impossível cadastrar sem mouse          | 7 (flexibilidade) / Acessibilidade | 4               | Conserto 3   |
| 20  | Zoom                         | No celular a página não deixa dar zoom                                                                       | Acessibilidade (zoom)              | 3               | Conserto 1   |
| 21  | Aba do navegador             | A aba não tem título, só o endereço                                                                          | Acessibilidade (título)            | 2               | Conserto 1   |
| 22  | Campo do CPF depois do erro  | A borda do CPF fica vermelha mesmo quando o erro foi no nome ou no e-mail                                    | 9 (reconhecer e sair do erro)      | 2               | Conserto 3   |

Heurísticas cobertas: 1, 2, 3, 4, 5, 6, 7, 8, 9 e 10, além de 5 itens de acessibilidade.

## Lighthouse (Acessibilidade, Desktop)

Lighthouse 13.8, Chrome 159, perfil limpo (janela anônima), só _Accessibility_.

- Antes dos consertos: **47** (contraste em 21 elementos, sem `<title>`, sem `lang`, logo sem `alt`, zoom bloqueado, `<h1>` → `<h4>`, sem `<main>`)
- Depois do Passo A6: **93** (sobrou só o contraste)
- Depois do Passo A7: **100**
- Depois do Passo A8: **100**

## Teste do teclado

- Antes: consegui cadastrar um cliente só com o teclado? **Não.** O foco é invisível; o Tab passa por Nome, CPF, E-mail e pelos três "alt" e volta ao início, sem nunca chegar no POST nem no ✕. Enter no campo não faz nada.
- Depois do Passo A7 (nota 100): **ainda não.** O foco ficou visível, mas o Tab continua sem chegar no POST e no ✕.
- Depois do Passo A8: **sim.** O foco é visível e passa por Nome, CPF, E-mail, Salvar cliente e Editar/Remover de cada linha. Só o nome + Enter: o navegador aponta o CPF como obrigatório. CPF repetido: "Salvando…" e depois "Erro: Já existe um cliente com este CPF." CPF novo: "Pronto: cliente Davi Melo salvo.", 4 linhas e foco de volta no Nome. Editar Bruno: título "Editando: Bruno Souza", botão "Salvar alterações" e "Cancelar edição" visível. Remover Carla: pede confirmação, "Removendo Carla Dias…", "Pronto: cliente Carla Dias removido." e o foco vai para "Clientes cadastrados".
