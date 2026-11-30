# Relatório de Encerramento do Projeto — E-tecidos

| Campo | Informação |
|---|---|
| **Versão** | 1.0 |
| **Data de status (corte)** | 30/11/2026, semana 12 de GPTI (atividade G12) |
| **Versão congelada do produto** | `main` no commit `033ce1b` (18/11/2026), o último do repositório na data de corte |
| **Período coberto** | Projeto inteiro (03/08 a 30/11/2026). O detalhe continua o [Status Report 3](status-report-3.md), que cobriu até 16/11 |
| **Patrocinador** | Prof. Diogo Mendonça |
| **Gerência (GPTI — Grupo J)** | Bernardo Monteiro Rodrigues Lima, Jose Luka de Miranda Goncalves, Thiago Athanasio Barreto da Rocha Petitinga |
| **Produto (PSW — Grupo 10)** | Lorenzo Silva da Torre, Gabriel de Matos Peixoto da Conceicao, Walter Henrique de Avila Goncalves |
| **Linha de base usada** | AV1, versão 1.0 de 05/10/2026: [plano](plano-de-projeto.md), [dicionário](dicionario-eap.md) e [termo](termo-de-abertura.md). Nenhuma mudança foi aprovada depois dela. A MUD-01 terminou sem decisão (seção 9). |
| **Horas realizadas** | As informadas pela equipe em 16/11/2026 e registradas no SR3: PSW 162 h e GPTI 96 h (G01–G11). São por equipe, sem detalhe por atividade (Q-03). |

## 1. Resumo para o patrocinador

**O M2 não é aceito integralmente.** A API Express com MongoDB, a senha em hash e a permissão verificada no servidor passaram em todos os casos do dicionário, agora **executados**, e não só lidos como no SR3. A **finalização de compra não existe**: o botão "Finalizar compra" não tem ação, e a API não tem rota para o cliente gravar uma venda. Isso derruba os pacotes 1.5.6 e 1.6.2, o REQ-03 e o primeiro objetivo do termo. O critério geral do plano (seção 4.1) pede que 1.4, 1.5 e 1.6 sejam reproduzidos. Por isso, a GPTI registra o **aceite parcial**: aceita os pacotes que passaram e recusa os que falharam, conforme pede o pacote 1.1.3.

O critério de cor é o do SR3. **Verde**: dentro de 10% e marcos no prazo. **Amarelo**: desvio acima de 10% ou risco de perder um marco. **Vermelho**: marco perdido, pacote essencial ausente ou previsão acima de 306 h.

| Dimensão | Situação | Número e justificativa |
|---|---|---|
| Escopo | **Vermelho** | Pacote essencial ausente: compra ponta a ponta (1.5.6 e 1.6.2). As instruções com Docker não sobem o sistema (1.7.3). Valor agregado de 235,5 h em 270 h. |
| Prazo | **Vermelho** | M2 da PSW perdido: o último incremento é de 18/11, 8 dias depois de 10/11, e ainda incompleto. IDP final de 0,87. |
| Custo | **Amarelo** | IDC de 0,91: 22,5 h (R$ 424,04) foram pagas sem entrega aceita. A previsão final é de 270 h, abaixo das 306 h. A variação fica abaixo de 10%, mas as horas vêm por equipe e são idênticas ao plano (seção 6). |

**Decisão pedida ao patrocinador:** encerrar o projeto nesta versão, com a compra registrada como não entregue (opção A da seção 9).

## 2. Como o aceite foi verificado

A regra é a do dicionário: o aceite só vale quando o critério observável é reproduzido. O SR3 tinha conferido o backend só por leitura, porque não havia MongoDB nem histórico de commits. Este encerramento **executou** os casos e usou o histórico do repositório.

1. **Testes automatizados da PSW:** `npm test` em `backend/` executou **15 testes, 15 passaram** e nenhum falhou. O SR3 só tinha conseguido rodar 3 dos 6 testes que existiam na cópia que usou.
2. **Roteiro de aceite da GPTI contra a API real:** MongoDB 7 em replica set local, `db:push` e `db:seed` do repositório, e a API iniciada pelo caminho npm do README.
   - O roteiro está em [evidencias/aceite-m2.mjs](evidencias/aceite-m2.mjs) e o resultado em [evidencias/aceite-m2-resultado.txt](evidencias/aceite-m2-resultado.txt).
   - Resultado: **18 verificações passaram e 1 falhou**, a da compra.
   - O roteiro também reiniciou a API, para conferir a persistência.
   - A senha conferida no banco está gravada como `scrypt$...`, e a senha em texto não aparece no documento.
3. **Instruções de execução:**
   - O caminho com Docker foi seguido como o README manda e falhou (seção 7, DF2 a DF4).
   - O caminho com npm funcionou.
4. **Leitura de código, para o que não aparece na API:**
   - o botão de compra (`frontendd/src/components/Carrinho.jsx:158`, sem `onClick`);
   - as mensagens de erro de login, do painel e da loja;
   - a validação de CNPJ;
   - o `npm run build`, que passou;
   - o `npm run lint`, que acusou 1 erro.
5. **Autoria dos commits**, para comparar quem foi escalado no cronograma com quem entregou (seção 5). O commit mostra autoria, não esforço: trabalho em par sem registro não aparece.

## 3. Objetivos do termo de abertura

| Objetivo (termo, seção 2) | Resultado | Evidência |
|---|---|---|
| Cliente PF consulta o catálogo, monta o carrinho, finaliza a compra e a venda aparece no painel | **Não atingido** | Catálogo e carrinho funcionam. A compra não grava venda: o cliente recebe 403 em `POST /api/vendas`, e não há outra rota de compra. |
| Cada perfil só acessa o que lhe cabe | **Atingido** | Cliente recebe 403 em vendas e o fornecedor recebe 403 em contas, direto na API. O fornecedor vê 20 de 20 vendas, todas do PJ-001, e não altera produto de outro fornecedor (404). |
| No M2, senha não fica em texto e a permissão é verificada pela API | **Atingido** | Hash scrypt no banco. Chamada sem JWT recebe 401. Os testes `auth.test.js` passaram. |
| AV1 na semana 8; encerramento e lições aceitos na semana 12 | **Parcial** | AV1 entregue em 05/10, nota 95. Os Status Reports 1 a 3 foram entregues pelo Teams. Este relatório é o encerramento e depende do aceite do patrocinador. |

## 4. Escopo: aceite por pacote

### 4.1 Marco 1 — registro que faltava (Q-01 e Q-05)

O [SR1](status-report-1.md) recomendou aceitar 1.4.1 a 1.4.8 depois da execução (Q-01), e o [SR3](status-report-3.md) ainda registrava o aceite do M1 como aberto desde a semana 8. A execução do roteiro de 1.4.1 a 1.4.8 está na correção da AV1 de PSW, publicada pelo patrocinador em 13/10/2026 (`avaliacao/av1-psw.md`, PR #7 do repositório). A correção dá **30 de 30 pontos de escopo** e descreve o que foi feito na tela:

- catálogo vindo da API;
- detalhe da seda;
- carrinho com subtotal R$ 420,00, frete R$ 25,00 e total R$ 445,00;
- `/carrinho` sem login volta para o login;
- cliente barrado em `/admin`;
- produto cadastrado e persistido;
- contas PF com editar, suspender e excluir.

Com essa evidência, a GPTI **registra o aceite do M1 (1.4.1 a 1.4.9)** e fecha a Q-01 e a Q-05. O registro chega com atraso de oito semanas, e isso entra nas lições (seção 10). O carrinho (`Carrinho.jsx`) não tem nenhuma linha alterada desde o M1.

### 4.2 Marco 2

**P** = passou; **F** = falhou; **P\*** = passou por leitura de código, sem execução na tela.

| Pacote | Aceite observável (dicionário) | Resultado | Evidência |
|---|---|:---:|---|
| 1.3.3 API Express inicial | Rota de verificação; frontend não acessa o MongoDB | P | `GET /api/health` → 200; o frontend só chama `/api` |
| 1.3.4 MongoDB de desenvolvimento | Registro gravado é lido depois de reiniciar a API | P | Produto `tricoline-de-aceite` continua depois do reinício |
| 1.5.1 API de produtos | CRUD persiste; fornecedor recebe recusa em produto de outro | P | Fornecedor cria com `fornecedorId` da própria conta (o corpo pedia PJ-999); PATCH no produto do PJ-002 → 404 |
| 1.5.2 API de contas | Só o administrador gere contas | P | Administrador lê contas PJ (200); fornecedor → 403 |
| 1.5.3 API de vendas | Consulta para administrador e fornecedor; escrita só do administrador | P | Fornecedor vê só as próprias vendas; `POST /vendas` do fornecedor → 403 |
| 1.5.4 Autenticação com hash | Cadastro novo entra; senha não aparece; senha errada é recusada | P | Cadastro PF 201 e login 200; cadastro PJ 201; senha errada 401; hash scrypt no banco |
| 1.5.5 Autorização nas rotas | Chamada direta sem permissão é recusada | P | Sem JWT → 401; cliente → 403 |
| **1.5.6 Finalização de compra** | Compra grava venda igual ao carrinho e limpa o carrinho | **F** | Botão sem ação; cliente PF sem rota de escrita em vendas (403). Já apontado na Q-02 do SR3 |
| 1.5.7 Persistência | Produtos, contas e vendas continuam depois de reiniciar | P | Produto e conta cadastrados continuam depois do reinício |
| 1.6.1 Frontend na API Express | Fluxos do M1 sem `json-server` | P | O `json-server` não está nas dependências nem nos scripts; o Vite encaminha `/api` ao Express. Sobram `frontendd/server/db.json` e `frontendd/scripts/build-db.js`, sem uso |
| **1.6.2 Compra ponta a ponta** | Cliente compra e a venda aparece nos painéis | **F** | Depende de 1.5.6 |
| 1.6.3 Permissões ponta a ponta | Bloqueios de 1.4.4 valem direto na API | P | Cliente → 403 em vendas; fornecedor → 403 em contas |
| 1.6.4 Erros tratados | Login inválido, falta de permissão e API fora mostram mensagem | P\* | `api.js` lança a mensagem da API; Login, Admin e Index exibem um alerta |
| **1.6.5 Demonstração final** | Roteiro de 1.6.1 a 1.6.4, ou registro do caso que falhou | **F** | Não há registro de demonstração do M2 (Q-06 do SR3); este relatório registra o caso que falhou |
| 1.7.1 Testes dos fluxos | Resultado para catálogo, carrinho, compra, login e perfis | P | Seção 2 e 4.1 |
| 1.7.2 Defeitos tratados | Corrigido ou listado como limitação | P | Seção 7 lista os sete defeitos abertos |
| **1.7.3 Instruções de execução** | Outro aluno sobe API, banco e frontend só com o README | **F** | O caminho com Docker falha em três pontos (DF2 a DF4); o caminho com npm funciona |
| 1.7.4 Encerramento e lições | Diz o que foi aceito, o que ficou de fora e o que não se repetiria | Este documento | Seções 4, 7 e 10 |
| 1.7.5 Pendências para operação real | Lista separada, sem dono neste projeto | Este documento | Seção 11 |

## 5. Cronograma: planejado contra realizado (pós-M1)

Datas reais tiradas do histórico de `main`, que o SR3 não tinha. Semanas de PSW: S9 em 13/10, S10 em 27/10, S11 em 03/11, S12 em 10/11.

| ID | Atividade | Responsável no plano | Planejado | Real (commits) | Situação | Autoria no repositório |
|---|---|---|---|---|---|---|
| D10 | Express, MongoDB e sementes | PSW (3) | S9 (13/10) | 31/10 | Concluída e aceita, 18 dias depois | Gabriel |
| D11 | APIs de produtos, contas e vendas | PSW (3); Walter na S10 | S9–S10 | 31/10 a 05/11 | Concluída e aceita | Gabriel |
| D12 | Autenticação com hash e autorização | Gabriel | S10–S11 | 31/10 a 05/11 | Concluída e aceita | Gabriel |
| D13 | Finalização de compra que grava a venda | Lorenzo | S10–S11 | — | **Não iniciada** | Nenhum commit |
| D14 | Painel de vendas e escopo do fornecedor sobre a API | Walter e Gabriel | S11 | 31/10 | Concluída e aceita | Gabriel |
| D15 | Integrar, testar, documentar e demonstrar | PSW (3) | S12 (10/11) | 05/11 a 18/11 | **Não aceita**: falham 1.6.2 e 1.7.3 | Gabriel |
| M2 | Sistema integrado | Equipes | 10/11 (PSW); aceite 30/11 | Último incremento em 18/11 | **Aceite parcial** | — |
| G09–G11 | Status Reports 1 a 3 | GPTI (3) | S9–S11 | Entregues pelo Teams: SR1 com corte em 06/10, SR2 em 02/11 e SR3 em 16/11 | Concluídas. Os três foram adicionados ao repositório em 30/11 | — |
| G12 | Encerramento e lições | GPTI (3) | S12 (30/11) | 30/11 | Entregue; aguarda aceite | Este documento |

**Caminho crítico.** O caminho crítico era D10 → D11 → D14 → D15 → M2. Ele atrasou já em D10, que começou em 31/10 em vez de 13/10. D11, D12 e D14 fecharam até 05/11, cinco dias antes do M2. D15 avançou até 18/11, oito dias depois, e não fechou: a compra (D13) nunca começou, e sem ela 1.6.2 não tem como passar.

**Pessoas: horas informadas contra autoria.** As horas informadas em 16/11 dão 54 h para cada aluno de PSW e 32 h para cada aluno de GPTI, exatamente a alocação do plano (seções 5.5 e 5.6). O repositório mostra outra distribuição:

- Depois do M1, todos os commits de produto são de Gabriel.
- Walter tem commits até 06/10 e nenhum depois.
- Lorenzo não tem commit no projeto, o que a AV1 de PSW já tinha registrado.
- Na GPTI, o único commit é o da pasta `gerencia/`, feito por Thiago em 05/10.

Sem apontamento por atividade (Q-03), a GPTI não consegue conciliar as duas fontes. O relatório registra a divergência e não a resolve. A divisão individual da PSW era uma proposta a confirmar com o Grupo 10, e essa confirmação nunca foi registrada (plano, seção 8).

## 6. Valor agregado no encerramento

**Regra de crédito: 0/100.** A atividade só recebe o valor planejado se o aceite do dicionário foi reproduzido. Na data de corte o projeto termina, então não há atividade "em andamento". Taxa-sombra única do plano: R$ 18,8461538/h, para PSW e GPTI. Por isso, os índices em horas e em reais coincidem.

| Bloco | VP (até o corte) | VA (aceito) | CR (informado em 16/11) | Sem crédito |
|---|---:|---:|---:|---|
| PSW até o M1 (D01–D09) | 108 h | 108 h | 162 h para toda a PSW | — |
| PSW depois do M1 (D10–D15) | 54 h | 31,5 h | (incluído acima) | D13 (9 h), D15 (13,5 h) |
| GPTI até a AV1 (G01–G08) | 60 h | 60 h | 96 h para G01–G11 | — |
| GPTI depois da AV1 (G09–G11) | 36 h | 36 h | (incluído acima) | — |
| GPTI encerramento (G12) | 12 h | 0 h | não informado | G12, aguarda aceite |
| **Total** | **270 h = R$ 5.088,46** | **235,5 h = R$ 4.438,27** | **258 h = R$ 4.862,31** | **34,5 h** |

De onde sai cada VA:

- PSW pós-M1: D10 4,5 h + D11 13,5 h + D12 7,5 h + D14 6 h = 31,5 h, todas aceitas na seção 4.2.
- PSW até o M1: aceito na seção 4.1.
- GPTI até a AV1: aceito na AV1 de GPTI (95/100).
- G09–G11: crédito pela entrega dos três Status Reports. Ressalva: eles foram entregues pelo Teams, e a disciplina pede `.md` no repositório.

| Indicador | Fórmula | Valor |
|---|---|---|
| Variação de prazo | VPr = VA − VP | 235,5 − 270 = **−34,5 h (−R$ 650,19)** |
| Índice de desempenho de prazo | IDP = VA ÷ VP | 235,5 ÷ 270 = **0,87** (PSW 139,5 ÷ 162 = 0,86; GPTI 96 ÷ 108 = 0,89) |
| Variação de custo | VC = VA − CR | Mesma janela, sem o G12: 235,5 − 258 = **−22,5 h (−R$ 424,04)**, 9,6% do VA |
| Índice de desempenho de custo | IDC = VA ÷ CR | 235,5 ÷ 258 = **0,91** |
| Estimativa no término | ENT = CR + reestimativa do restante | 258 + 12 (G12, como planejado) = **270 h = R$ 5.088,46** |
| Variação no término | VNT = ONT − ENT | 270 − 270 = **0 h** |
| Índice para término | IDPT = (ONT − VA) ÷ (ONT − CR) | (270 − 235,5) ÷ (270 − 258) = **2,88** |

**Premissa da ENT.** O plano deixou de valer para o restante: na opção A só sobra o G12, e a D13 não será retomada. Por isso a ENT usa CR mais reestimativa, e não ONT ÷ IDC.

**Leitura.**

- O projeto termina dentro da linha de base de custos: 270 h, contra 306 h com contingência. A contingência e a reserva gerencial (R$ 403,68) não foram consumidas.
- O que não fecha é o valor. As 22,5 h da VC são, exatamente, D13 e D15, horas pagas sem entrega aceita. O SR3 já tinha registrado que as 9 h de D13 foram gastas sem o 1.5.6 existir.
- O IDPT de 2,88 diz que, para entregar todo o valor planejado dentro do orçamento, cada hora restante teria de render quase três. Isso confirma que o escopo original não fecha sem nova decisão (seção 9).
- **Limite do número.** As 258 h são por equipe e coincidem com o plano hora a hora. Não houve apontamento por atividade (Q-03), e o histórico de commits não mostra a mesma distribuição (seção 5). O IDC de 0,91 vale o que valem essas horas informadas.

## 7. Defeitos abertos (pacote 1.7.2)

| ID | Defeito | Pacote violado | Situação |
|---|---|---|---|
| DF1 | O botão "Finalizar compra" não tem ação. A API não tem rota para o cliente PF gravar a venda: `POST /vendas` exige `vendas:write`, que só o administrador tem. | 1.5.6, 1.6.2 | Aberto; limitação da demonstração |
| DF2 | O `docker-compose.yml` é inválido. Na linha do healthcheck do backend, o trecho `r.ok ? 0 : 1` é lido pelo YAML como chave e valor, e `docker compose up` para com "services.backend.healthcheck.test.3 must be a string". Pôr a linha entre aspas resolve. | 1.7.3 | Aberto |
| DF3 | Com DF2 corrigido, o container do backend reinicia em loop: roda como usuário `node`, e o logger tenta criar `/app/logs`, pasta do root (`EACCES`). | 1.7.3 | Aberto |
| DF4 | O caminho com Docker não roda `db:seed`, e o README não pede isso. O banco sobe vazio, e os usuários de demonstração do README não existem. | 1.7.3 | Aberto |
| DF5 | Na tela de cadastro PJ, todo CNPJ, mesmo válido, recebe "CNPJ inválido.". `validarCNPJ` testa o texto com pontuação, e sem pontuação chama `repetido`, que não existe (a função é `repetidos`). Isso dá `ReferenceError`, e o `npm run lint` acusa o mesmo erro. O cadastro pela API funciona (201). | 1.4.3, 1.5.4 | Aberto |
| DF6 | O link "Esqueci a senha" aponta para `#esqueci-senha` e não faz nada. A AV1 de PSW já tinha apontado esse defeito. O link "Continuar com o Google", apontado junto com ele, foi removido. | 1.4.3 | Aberto |
| DF7 | O README está desatualizado, como o SR3 já apontava. "Pendências" diz que a API não aplica autorização e cita o JSON Server. "Estrutura" cita `models/` com Mongoose, mas o projeto usa Prisma. "Protótipos" exibe a tela de chat, que está fora da EAP. | 1.7.3 | Aberto; a ação do SR3 (Walter) não foi executada |

## 8. Riscos: o que aconteceu

O SR3 avaliou os gatilhos sem o histórico de commits. Esta tabela é a posição final.

| ID | Ocorreu? | Evidência | Resposta executada |
|---|---|---|---|
| RT01 Aprendizagem de Express e MongoDB atrasa o M2 | **Sim**. O SR3 tinha dito "aparentemente não", mas não tinha as datas | O gatilho era "API sem rota ao fim da S9". A primeira rota é de 31/10, depois da S10. | Não há registro da resposta planejada. O backend saiu de um único autor. |
| RT02 Autenticação no servidor atrasa | Não | Login, hash e autorização passaram em 05/11, antes do gatilho (S11). Os testes executados passaram. | — |
| RT03 Contrato diverge | Não, no código | Os fluxos do M1 funcionam sobre a API; a divergência ficou só no README (DF7) | — |
| RT04 Código com IA não compreendido | Sem evidência | Não há registro de revisão por outro aluno (pacote 1.1.4) | Não verificável |
| RT05 Compra grava venda errada | **Virou questão maior** | A compra não foi construída (Q-02 → DF1) | Nenhuma |
| RG01 Ausência de integrante | **Indício, não comprovado** | Pelas horas informadas, todos cumpriram a carga. Pelo repositório, Walter não tem commit depois de 06/10, e Lorenzo não tem nenhum. | Sem apontamento por atividade, o gatilho não pôde ser medido |
| RG02 Pedido fora da EAP | **Sim** | Chat e avaliação no README, sem pedido (MUD-01). Docker e Compose adicionados sem pedido, enquanto D13, que está na EAP, não começou. | Registro como trabalho futuro (seção 9) |
| RG03 Artefato rejeitado | Parcial | AV1 com 95; descontos no cronograma (2 pontos), na falta de oportunidade (1) e no dicionário (2) | As correções pedidas não foram reapresentadas |
| RG04 Decisão de marco atrasa | **Sim, nos dois marcos** | O aceite do M1 ficou sem registro até este relatório; o M2 chega a 30/11 com um pacote crítico aberto | Escalado ao patrocinador no SR3 e nesta data (seção 9) |
| OP01 Oportunidade: testes automatizados e documentação da API | **Sim, aproveitada** | 15 testes e `docs/API.md`, com 279 linhas | Tornou o aceite da GPTI reproduzível em minutos |

A AV1 descontou a falta de oportunidade no registro. A OP01 é registrada aqui, depois do fato, e conta como lição (seção 10).

## 9. Questões, mudanças e decisão pedida

**Fechamento das questões abertas no SR3:**

| ID | Situação em 30/11 |
|---|---|
| Q-01 Roteiro do M1 | **Fechada**: execução registrada pelo patrocinador na AV1 de PSW (seção 4.1) |
| Q-02 Botão "Finalizar compra" | **Fechada como defeito**: virou DF1, e 1.5.6 e 1.6.2 foram recusados |
| Q-03 Apontamento por aluno e atividade | **Não fechada**: o projeto termina só com horas por equipe (lição 1) |
| Q-04 VA e IDC | **Fechada**: VA 235,5 h e IDC 0,91 (seção 6) |
| Q-05 Aceite do M1 | **Fechada**: aceite registrado na seção 4.1, oito semanas depois da data |
| Q-06 Situação do M2 da PSW | **Fechada**: último incremento em 18/11 (testes e `docs/API.md`), sem a compra |
| MUD-01 Chat fora da EAP | **Sem decisão do patrocinador**. Nenhum código foi escrito para o chat nem para a avaliação; os dois ficam como trabalho futuro (seção 11), como o SR3 recomendou (opção B) |

**Desvios sem pedido de mudança:**

| Desvio | Efeito em escopo, prazo e custo |
|---|---|
| D13 (compra) não executada e sem pedido de corte de escopo | Escopo: REQ-03 não entregue. Prazo: M2 incompleto. Custo: 9 h pagas sem VA. |
| Docker e Compose adicionados (fora da EAP) | Escopo extra, que não funciona (DF2 a DF4). Horas não separadas. |
| Incremento depois da data do M2 (18/11) | 8 dias de atraso sobre 10/11 |

**Decisão pedida ao patrocinador sobre o M2.** Continua a decisão da seção 8 do SR3, agora com números.

| Opção | O que acontece | Efeito |
|---|---|---|
| **A. Encerrar nesta versão (recomendada)** | Aceite parcial; DF1 a DF7 viram limitações; a compra entra nas pendências (seção 11) | ENT de 270 h; o projeto termina em 30/11 |
| B. Reabrir D13 até 07/12 | A PSW constrói a compra (rota no backend e ação na tela) e a GPTI repete o roteiro | 9 h de D13 pela linha de base e cerca de 2 h de verificação: ENT de 281 h (R$ 5.295,77), dentro das 306 h. Usa o prazo extra da disciplina e deixa a correção para a última semana. |

A opção A é a recomendada. O SR3 pediu à PSW, em 16/11, que dissesse se o 1.5.6 sairia antes de 30/11. Não há resposta registrada, e nenhum commit depois de 18/11. Esperar até 07/12 sem compromisso de quem executa repetiria o desvio das semanas 10 a 12.

## 10. Lições aprendidas

O que a equipe **não repetiria**:

1. **Apontar horas por equipe, de uma vez e iguais ao plano.**
   - As 258 h chegaram em 16/11, por equipe, idênticas à alocação planejada.
   - Com isso dá para calcular o IDC, mas não para saber onde as horas foram gastas, nem conciliar com o repositório (seção 5).
   - Da próxima vez: apontamento semanal por pessoa e por ID de atividade, desde a semana 1, como pedia a seção 8 do plano.
2. **Deixar o compromisso de quem executa como "proposta".**
   - A divisão da PSW nunca foi confirmada com o Grupo 10. A AV1 já tinha avisado.
   - No M2, todo o código saiu de um aluno, e a atividade sem dono ativo (D13) foi a que não aconteceu.
   - Da próxima vez: nome confirmado pela pessoa antes de aprovar a linha de base.
3. **Entregar o controle fora do repositório.**
   - Os três Status Reports foram pelo Teams e só entraram em `gerencia/` no encerramento. Até lá, o patrocinador não tinha como vê-los no repositório.
   - Da próxima vez: cada entrega vira `.md` no repositório na própria data.
4. **Verificar por leitura quando o aceite pede execução.**
   - O SR3 conferiu o backend lendo o código, sem banco nem histórico, e por isso não viu que o RT01 tinha disparado.
   - O encerramento executou os mesmos casos em um MongoDB local, em menos de uma hora.
   - Da próxima vez: a GPTI monta o ambiente de execução já no M1.
5. **Adiar o registro do aceite.**
   - O aceite do M1 só foi registrado na semana 12, embora a evidência existisse desde 13/10.
   - Da próxima vez: o aceite é registrado no repositório na semana do marco (pacote 1.1.3).
6. **Controlar escopo só contra pedidos de fora.**
   - O trabalho fora da EAP veio da própria equipe: chat e avaliação no README, e Docker no código. Enquanto isso, um item da EAP ficou parado.
   - Da próxima vez: incremento novo também é conferido contra a EAP.
7. **Aceitar instrução de execução sem executá-la.**
   - O README de Docker falha em três pontos.
   - Da próxima vez: antes do marco, outra pessoa sobe o sistema só com o README (pacote 1.7.3).

O que a equipe **repetiria**:

- **Aceite observável no dicionário.** Critérios como "fornecedor recebe recusa ao alterar produto de outro" viraram uma verificação automática, sem discussão sobre o que conta como pronto.
- **Testes automatizados e documentação da API.** Com eles, o aceite de 30/11 foi reproduzível e pode ser repetido pelo patrocinador com o roteiro em `evidencias/`.

## 11. Pendências para uma operação real (pacote 1.7.5)

Trabalho futuro, **sem dono neste projeto**:

| Área | Pendência |
|---|---|
| Compra | Finalização de compra que grava a venda (DF1), com validação do carrinho no servidor |
| Pagamento | Gateway, Pix ou cartão, e emissão fiscal: fora do escopo desde o termo |
| Frete | Cálculo real e transportadora. Hoje o frete é fixo e simulado em R$ 25,00 |
| Estoque | Controle físico de metragem disponível |
| Segurança | Recuperação de senha (DF6), limite de tentativas de login, segredo JWT gerido fora do repositório, adequação à LGPD para dados reais |
| Hospedagem | Ambiente publicado, domínio, MongoDB gerido e backup. O Docker precisa dos ajustes DF2 a DF4 antes de servir de base |
| Funcionalidades futuras | Avaliação de produtos e chat (MUD-01), já descritos nas "Pendências" do README da PSW |

## 12. Transição e encerramento administrativo

- **O que é entregue:**
  - o repositório no commit `033ce1b`, com o README, `docs/API.md`, os Status Reports 1 a 3 e este relatório;
  - o roteiro de aceite, em `gerencia/evidencias/`.
- **Quem recebe:** o patrocinador, como artefato acadêmico. Não há cliente nem equipe de operação para receber o produto. A loja é fictícia, como diz o termo.
- **Liberação das equipes:** com o aceite ou a ciência do patrocinador, GPTI e PSW ficam liberadas. Não há suporte nem manutenção previstos depois do semestre.
- **Arquivo:** os artefatos de gestão ficam em `gerencia/`. Os dados usados nos testes são fictícios, e o banco de verificação foi descartado depois do roteiro.

## 13. Aceite

| Papel | Nome | Registro | Data |
|---|---|---|---|
| Patrocinador | Prof. Diogo Mendonça | Ciência e decisão sobre a seção 9 |  |
| Gerência (GPTI — Grupo J) | Bernardo, Jose Luka e Thiago | Aceite do M1 (seção 4.1) e aceite parcial do M2 (seção 4.2) | 30/11/2026 |
| Produto (PSW — Grupo 10) | Lorenzo, Gabriel e Walter | Ciência dos defeitos da seção 7 |  |
