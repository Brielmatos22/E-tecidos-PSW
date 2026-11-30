# Status Report 2 — Situação do Marco 2

**Projeto:** E-tecidos · **Elaborado por:** Equipe GPTI, Grupo J (Bernardo, Jose Luka, Thiago)

> Esta versão traz só o que os materiais disponíveis sustentam: o Status Report 1, o README e as issues do repositório até 02/11/2026. Cronograma, valor agregado, previsão e recursos ficaram de fora porque o cronograma da AV1 e o apontamento de horas não foram fornecidos. Nenhum número foi estimado.

**Data de status:** 02/11/2026

**Período coberto:** 07/10/2026 a 02/11/2026 (continua o SR1, que cobriu até 06/10/2026, commit `303b82e`)

**Linha de base:** a da AV1 (escopo, EAP, dicionário v1.0 de 05/10/2026, cronograma e orçamento). Nenhuma mudança aprovada consta nos materiais; enquanto a MUD-01 esperar decisão, vale o plano original.

**Medição de horas:** o apontamento por aluno e por atividade (D01–D15) foi aberto como Q-03 no SR1, com prazo de 13/10/2026. As horas apontadas não foram fornecidas, e o CR não foi calculado.

> A GPTI verifica e recomenda. O aceite formal é do patrocinador.

## 1. Situação geral

**Escopo, prazo e custo: não classificados.** Verde, amarelo ou vermelho só vale com número, e não há número apurado: sem horas apontadas não existem CR, IDC nem VA, e sem o cronograma da AV1 não existe folga do caminho crítico. A falta do apontamento está registrada como Q-04. No SR1 (06/10/2026) a situação era amarela, e nenhum dos 9 pacotes do M1 tinha execução verificada: 8 estavam pendentes de execução e o 1.4.9 tinha só a parte documental aprovada.

## 2. Escopo desde o Status Report 1

- **M1 (1.4.1 a 1.4.9):** o resultado da execução (Q-01) não consta nos materiais, então os pacotes continuam **pendentes de execução**, como no SR1.
- **M2:** o README de 02/11/2026 descreve como feitos o backend Express com MongoDB, o login com JWT, o cadastro que cria conta PF ou PJ com credenciais, a leitura de produtos e vendas limitada ao `fornecedorId` e a matriz CRUD. Isso é declaração do README. Nenhum item foi verificado contra o dicionário, então contam como **não demonstrados**.
- **Chat e avaliação de produtos:** o README os lista como pendências ainda não implementadas. O chat está fora da EAP (ver MUD-01).
- **README com contradições:** a seção de pendências ainda cita JSON Server e diz que a API não aplica autorização, enquanto o restante descreve Express, MongoDB e JWT com permissões. Isso reforça a necessidade de verificar por execução.
- **Issues abertas:** #4 "HTML sobre", #5 "HTML contatos" e #6 "Matriz CRUD", abertas por walterhag em 08/09/2026. A matriz CRUD já está no README, mas a #6 segue aberta.

| Pacote | O que o README de 02/11 declara | Resultado |
| --- | --- | --- |
| 1.3.3 / 1.3.4 Express e MongoDB | Backend Express com MongoDB e Prisma | Não demonstrado |
| 1.5.4 Gravação do cadastro | Cadastro público cria conta PF ou PJ e credenciais | Não demonstrado |
| 1.5.5 Bloqueio na API (fornecedor) | API exige JWT e limita produtos e vendas ao `fornecedorId` | Não demonstrado |
| 1.5.6 Finalizar compra | Nenhuma tela de compra grava vendas; o fluxo é citado como pré-requisito pendente | Ausente, segundo o README |

## 3. Questões e mudanças

| ID | Tipo | Descrição | Dono | Prazo | Impacto | Situação em 02/11 |
| --- | --- | --- | --- | --- | --- | --- |
| Q-01 | Questão | Executar o protótipo e registrar o roteiro 1.4.1–1.4.9 | Thiago | 13/10/2026 | Escopo | Resultado não consta nos materiais |
| Q-02 | Questão | Botão "Finalizar compra" sem ação; confirmar no 1.5.6 (M2) | Lorenzo | 13/10/2026 | Escopo | README indica que o fluxo ainda não existe |
| Q-03 | Questão | Iniciar o apontamento de horas por aluno e atividade | Bernardo | 13/10/2026 | Custo | Horas não fornecidas |
| MUD-01 | Mudança | Chat fora da EAP, sem pedido de mudança | Jose Luka (registro) / PSW (pedido) | 26/10/2026 | Escopo, prazo e custo; horas não informadas | Pedido e decisão não constam nos materiais; README lista o chat como pendência |
| Q-04 | Questão | Sem horas apontadas: CR, IDC e VA não calculados | Bernardo (apontamento, Q-03) | 02/11/2026 | Custo | Aberta |

## 4. Decisões pedidas ao patrocinador

| Decisão | Opções | Efeito em horas |
| --- | --- | --- |
| Chat (MUD-01), prazo original 26/10/2026 | A: aprovar a inclusão no escopo. B: recusar e manter só como pendência no README | Não informado; depende do pedido de mudança da PSW |
| Aceite do M1 | A: aceitar 1.4.1–1.4.8 se a execução (Q-01) confirmar a leitura do código, como recomendou o SR1. B: não aceitar até a execução | Não informado |

## 5. Próximas ações

| Ação | Responsável | Prazo |
| --- | --- | --- |
| Executar o protótipo e registrar o roteiro 1.4.1–1.4.9 (Q-01) | Thiago | 13/10/2026 (original) |
| Confirmar o "Finalizar compra" no 1.5.6 (Q-02) | Lorenzo | 13/10/2026 (original) |
| Entregar o apontamento de horas por aluno e atividade (Q-03, Q-04) | Bernardo | 13/10/2026 (original) |
| Abrir o pedido de mudança do chat ou retirá-lo do README (MUD-01) | PSW; registro: Jose Luka | 26/10/2026 (original) |
