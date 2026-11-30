# Status Report 3 — Situação do Marco 2

**Projeto:** E-tecidos · **Elaborado por:** Equipe GPTI, Grupo J (Bernardo, Jose Luka, Thiago)

> Esta versão traz só o que os materiais disponíveis sustentam: o Status Report 2, o Business Case, o Termo de Abertura, o Plano do Projeto e o Dicionário da EAP (todos v1.0, 05/10/2026), a aula 10 e o **repositório do Grupo 10** (cópia em .zip, com arquivos datados de 05/11/2026, sem histórico de commits). Os pacotes foram conferidos por **leitura do código** contra o aceite do dicionário. **Nada foi executado:** não há MongoDB neste ambiente, e a geração do cliente Prisma falhou aqui, então só 3 dos 6 testes do backend rodaram (os de validação, que passaram); os 3 de integração, que usam o Prisma, não rodaram. Conferir pelo código não é aceite: o dicionário pede o caso reproduzido. Como a cópia não tem histórico, não dá para dizer o que mudou entre 03/11 e 16/11, nem o que a PSW entregou em 10/11. Os valores de linha de base vêm do plano. As horas realizadas foram informadas pela equipe em 16/11/2026. Nenhum outro número de execução foi estimado.

**Data de status:** 16/11/2026 (semana 11 da GPTI, atividade G11)

**Período coberto:** 03/11/2026 a 16/11/2026 (continua o SR2, que cobriu até 02/11/2026)

**Linha de base:** escopo (declaração 4.1, EAP e dicionário v1.0), cronograma (306 h: 270 h de atividades e 36 h de contingência; M1 na semana 8 e M2 na semana 12) e orçamento (linha de base de custos R$ 5.766,92, mais reserva gerencial de 7%, R$ 403,68, totalizando **R$ 6.170,61**; desembolso R$ 0,00). Nenhuma mudança aprovada consta nos materiais; enquanto a MUD-01 esperar decisão, vale o plano original.

**Medição de horas:** a equipe informou em 16/11/2026 as horas realizadas: PSW 162 h (54 h para cada um, Lorenzo, Gabriel e Walter) e GPTI 96 h (G01 a G11, 32 h para cada um). Total de **258 h**. O apontamento por atividade (D01–D15 e G01–G12) continua sem detalhe (Q-03), então o custo é calculado por equipe, não por pacote.

> A GPTI verifica e recomenda. O aceite formal é do patrocinador.

## 1. Situação geral

**Custo realizado (CR): R$ 4.862,31 (258 h), igual ao valor planejado até a data (variação de 0%, dentro do limite de 10% do plano).** Esse gasto, porém, não correspondeu a entrega completa: o IDC e o valor agregado dependem de aceite de pacote, e nenhum consta (Q-04), então a classificação de escopo e prazo por cor ainda não tem número. **Classificação (critério adotado neste relatório, a régua do SR1 não consta nos materiais; baseado nos limites de controle do plano, seção 5.1):** verde = dentro de 10% e marcos no prazo; amarelo = desvio acima de 10% ou risco de perder um marco; vermelho = marco perdido, pacote essencial ausente ou previsão acima de 306 h. O SR1 classificou como amarelo e o SR2 não classificou.

| Dimensão | Cor | Base |
| --- | --- | --- |
| Custo | **Verde** | CR igual ao VP (variação 0%); previsão de 270 h, abaixo das 306 h. Baseia-se nas horas informadas, que não medem entrega |
| Prazo | **Vermelho** | Aceite do M1 sem registro desde a semana 8 (05–06/10); M2 da PSW (10/11) sem demonstração nos materiais |
| Escopo | **Vermelho** | 1.5.6 ausente no código; REQ-03 e o primeiro objetivo do termo (compra que grava a venda) não cumpridos |

Há quatro sinais que o patrocinador precisa conhecer:

- O **aceite do M1** devia ter sido registrado na semana 8 (pacote 1.1.3, 05–06/10/2026) e segue sem registro.
- O **M2 da PSW** estava previsto para 10/11/2026 e não há demonstração nem material que o comprove. A folga da PSW no plano é nula, e a proteção do prazo é a reserva de 16 h.
- O **1.5.6 Finalizar compra está ausente, confirmado no código.** O botão "Finalizar compra" do carrinho não tem ação. Nenhuma chamada do frontend grava venda. No backend, só `vendas:write` cria venda, e o cliente PF não tem essa permissão. Falta, portanto, a regra de servidor e a tela. Isso quebra o primeiro objetivo do termo (o cliente PF compra e a venda aparece no painel), a REQ-03 e o D15 do plano.
- O **aceite do M2 pela GPTI** é em 30/11/2026, a 14 dias.

**O que mudou desde o SR2:** a Q-02 deixa de ser dúvida e vira fato: o 1.5.6 não existe no código. O restante do backend (1.5.1 a 1.5.5 e 1.5.7) confere com o aceite **por leitura**, o que melhora o quadro, mas sem execução não conta como aceito. As demais questões e a mudança do SR2 estão com o prazo original vencido, e duas pendências novas entram no controle: o aceite do M1 (Q-05) e o M2 da PSW (Q-06). Também passam a existir cronograma e orçamento da AV1, então há valor planejado para comparar quando as horas chegarem (seção 3).

**Em números (só o que o código sustenta):** dos 7 pacotes do 1.5, 6 conferem por leitura e 1 está ausente (1.5.6, planejado em 9 h no D13, 5,6% das 162 h da PSW). As 162 h da PSW foram gastas como planejado, incluindo as 9 h do D13 (R$ 169,62), e o pacote 1.5.6 não foi entregue. A classificação por cor está logo abaixo.

## 2. Escopo desde o Status Report 2

- **M1 (1.4.1 a 1.4.9):** o resultado da execução (Q-01) não consta nos materiais, então os pacotes continuam **pendentes de execução**. O aceite do M1 é do Thiago (1.1.3 e 1.4.9, com execução da PSW).
- **M1 e `json-server`:** o repositório já roda só contra a API Express (o cliente HTTP chama `/api`, e o Vite redireciona para o backend). Não há script de `json-server` no `package.json`, só um `frontendd/server/db.json` sem uso. O roteiro do M1 sobre o `json-server` (Q-01) não pode ser repetido neste estado do código. O M1 só se verifica pelo commit de 06/10/2026 (`303b82e`, citado no SR2).
- **M2:** os itens que o README declara como feitos foram **conferidos por leitura do código** e batem com o aceite do dicionário (tabela abaixo). Falta executar cada caso.
- **Chat e avaliação de produtos:** **não existe código de nenhum dos dois**; só texto no README (e a imagem `docs/img/chat.png` na seção "Protótipos"). Por isso a MUD-01 não tem horas gastas em código, e a recusa do patrocinador custaria só ajustar o README.
- **README com contradições:** a seção de pendências ainda cita JSON Server e diz que a API não aplica autorização, o que o código desmente (há JWT e permissão por rota). A seção "Estrutura" cita `models/` com schemas Mongoose, pasta que não existe (o backend usa Prisma). A seção "Protótipos" ainda exibe a tela de chat, que está fora da EAP. São divergências de documentação, ligadas a RT03.
- **Issues abertas:** #4 "HTML sobre", #5 "HTML contatos" e #6 "Matriz CRUD", abertas por walterhag em 08/09/2026. A matriz CRUD já está no README, mas a #6 segue aberta.

| Pacote (quem presta contas) | Aceite observável no dicionário | O que o README de 02/11 declara | Resultado |
| --- | --- | --- | --- |
| 1.3.3 / 1.3.4 Express e MongoDB (Gabriel / Walter) | API responde rota de verificação; registro gravado é lido depois de reiniciar a API | Backend Express com MongoDB e Prisma | Conferido por leitura: `/api/health` e schema Prisma para MongoDB existem. Persistência após reinício não executada |
| 1.5.1 a 1.5.3 APIs de produtos, contas e vendas (Gabriel) | CRUD persiste; fornecedor recebe recusa ao alterar produto de outro | Leitura limitada ao `fornecedorId` e matriz CRUD | Conferido por leitura: CRUD de produtos, contas e vendas, com `fornecedorId` imposto ao fornecedor. Vendas e contas só pelas permissões `vendas:*` e `contas:manage`. Não executado |
| 1.5.4 Autenticação com hash (Gabriel) | Cadastro novo grava e entra em seguida; senha não aparece em texto; senha errada é recusada | Login com JWT e cadastro PF/PJ com credenciais; hash não é citado na lista de funções, mas está na seção "Modelo de dados" | Conferido por leitura: hash scrypt com salt, comparação em tempo constante, login com senha errada devolve 401, cadastro grava conta e usuário em transação. Há teste da PSW (`auth.test.js`), **não executado aqui** |
| 1.5.5 Autorização nas rotas (Gabriel) | Chamada direta à API sem a permissão é recusada | API exige JWT e limita ao `fornecedorId` (a seção de pendências do README diz o contrário) | Conferido por leitura: `authenticate` e `requirePermission` em vendas, contas e escrita de produtos. O README está desatualizado, não o código |
| 1.5.6 Finalização de compra (Gabriel; executa Lorenzo) | Compra grava venda com cliente, produto, metros, valor e fornecedor iguais aos do carrinho, e limpa o carrinho | Nenhuma tela de compra grava vendas | **Ausente, confirmado no código:** botão sem ação e nenhuma rota de compra para o cliente PF |
| 1.5.7 Persistência (Gabriel) | Produtos, contas e vendas continuam depois de reiniciar a API | Não descrito | Conferido por leitura (Prisma sobre MongoDB). Não executado |
| 1.6.1 a 1.6.5 Integração e demonstração final (Walter) | Fluxos do M1 rodam contra a API Express, sem `json-server`; compra ponta a ponta; demonstração na semana 12 | Não descrito | 1.6.1: frontend já usa `/api` do Express (leitura). 1.6.2: **impossível sem o 1.5.6**. 1.6.3 a 1.6.5: não demonstrado |

## 3. Prazo e custo

O plano agora permite calcular o **valor planejado (VP)**, que sai só da linha de base e não depende de medição:

| Equipe | Atividades previstas até 16/11 | Horas | Custo simulado |
| --- | --- | ---: | ---: |
| PSW | D01–D15 completas (M2 em 10/11/2026, fim da semana 12) | 162 h | R$ 3.053,08 |
| GPTI | G01–G11 (G11 é este relatório) | 96 h | R$ 1.809,23 |
| **Total** | 95,6% das 270 h de atividades | **258 h** | **R$ 4.862,31** |

Contingência (36 h, R$ 678,46) e reserva gerencial (R$ 403,68) ficam fora do VP.

**Custo realizado:** 258 h, R$ 4.862,31 (PSW 162 h, R$ 3.053,08; GPTI 96 h, R$ 1.809,23), igual ao VP. Variação de custo contra o planejado: 0 h (0%).

**Não calculados:** valor agregado, IDC e IDP, porque o plano só dá crédito integral à atividade com aceite do dicionário e nenhum aceite de pacote consta. Fica um dado sem depender disso: as 9 h do D13 (R$ 169,62) foram gastas sem o 1.5.6 existir.

**Previsão (EAC):** com o G12 como planejado (12 h), o total chega a 270 h (R$ 5.088,46). Isso não inclui o retrabalho do 1.5.6, que ainda não tem estimativa. O limite do plano é 306 h, então a margem até ele é de 36 h, e acima disso a ação corretiva é obrigatória.

**Prazo:** o caminho crítico é D10 → D11 → D14 → D15 → M2, com folga nula para a PSW. O D13 (finalização de compra, 9 h) é predecessor do D15. O código confirma que o 1.5.6 está ausente, então o D15 não pode demonstrar a compra ponta a ponta (1.6.2) e o M2 da PSW não fecha no escopo original. As 9 h do D13 são trabalho de linha de base, não de contingência: as fatias da reserva da PSW são por evento nomeado (RT01 6 h, RT02 4 h, RT03 2 h, RT04 2 h, RT05 2 h) e nenhuma cobre um pacote inteiro faltando.

## 4. Engajamento das partes interessadas

A tabela usa o plano (seção 7): todos começam **neutros**, e a meta é líder para patrocinador, GPTI e PSW. Posição atual exige prova. A revisão da matriz estava prevista para a semana 11, e este relatório a cumpre.

| Parte (estratégia) | Do plano: hoje → meta | Posição atual | Evidência |
| --- | --- | --- | --- |
| Prof. Diogo Mendonça — patrocinador (gerenciar de perto) | Neutro → líder | **Neutro; sem movimento comprovado** | Duas decisões do SR2 sem resposta registrada; aceite do M1 aberto desde a semana 8. Não consta se o SR2 chegou |
| Equipe GPTI (gerenciar de perto) | Neutro → líder | **Apoiador, abaixo da meta** | SR1 e SR2 produzidos; 96 h aplicadas conforme o plano; apontamento detalhado (Q-03) ainda parcial |
| Equipe PSW (gerenciar de perto) | Neutro → líder | **Apoiador em parte** | O código entrega a maior parte do backend do M2 (autenticação com hash, autorização, CRUD com escopo, testes automatizados); porém o 1.5.6 está ausente, o M2 de 10/11 não tem material, a Q-01 está sem resultado e #4–#6 seguem abertas desde 08/09 |
| Clientes e fornecedores potenciais (manter informado) | Neutro → apoiador | **Neutro; sem contato** | A demonstração só estava prevista para o M2, se autorizada; nenhuma consta |
| Lojista potencial (monitorar) | Neutro → neutro | **Neutro; sem contato (como planejado)** | Não existe nesta etapa |

Antes de classificar o patrocinador como resistente ou desinformado, é preciso confirmar se o recado chegou (seção 5). Sem isso, só se pode dizer que ele não se moveu.

## 5. Comunicações

Cadência do plano: patrocinador recebe resumo quinzenal e demonstrações nas semanas 8 e 12 (dono: Thiago, canal Teams e repositório); GPTI e PSW têm reunião semanal (Bernardo e Walter); usuários potenciais veem uma demonstração no M2, se autorizada (Jose Luka).

| Mensagem | Dono | Destinatário | Previsto | Enviada | Recebida |
| --- | --- | --- | --- | --- | --- |
| SR2 (decisões MUD-01 e aceite do M1) | Thiago | Patrocinador | Semana 10 (09/11) | Não consta nos materiais | Não consta nos materiais |
| Demonstração e aceite do M1 | Thiago | Patrocinador | Semana 8 (05–06/10) | Não consta nos materiais | Não consta nos materiais |
| Pedido de mudança do chat (MUD-01) | PSW; registro: Jose Luka | Patrocinador | 26/10 | Não consta nos materiais | Não consta nos materiais |
| Reunião semanal GPTI e PSW | Bernardo e Walter | GPTI e PSW | Toda semana | Sem ata nos materiais | Sem ata nos materiais |
| Demonstração a usuários potenciais | Jose Luka | Usuários potenciais | M2, se autorizada | Não consta | Não consta |
| SR3 (este relatório) | Thiago | Patrocinador | 16/11 | Com a entrega | A confirmar |

Se o SR2 e o pedido da MUD-01 não chegaram ao patrocinador, as decisões estão paradas por falha de comunicação, e a falha entra no registro. Se chegaram, a falha é de resposta, e a ação é escalar.

## 6. Riscos e respostas

Os nove riscos do plano (seção 6.3.2) são acompanhados abaixo contra o gatilho de cada um. Risco que ocorreu deixa de ser risco e vira questão.

| ID | Risco | Gatilho do plano | Situação do gatilho | Resposta do plano e evidência |
| --- | --- | --- | --- | --- |
| RT01 | Aprendizagem de Express e MongoDB atrasa o M2 | API sem rota funcionando ao fim da S9 | Aparentemente não disparou: a API Express com Prisma e MongoDB existe. Execução não verificada | Estudo e pareamento na S9. Evidência: não consta |
| RT02 | Autenticação e autorização no servidor atrasam | Login pela API não funciona no início da S11 | Aparentemente não disparou: hash scrypt, JWT e permissões por rota presentes no código; teste de integração da PSW existe. Execução não verificada | Biblioteca pronta de hash (o código usa o módulo `crypto` do Node) e teste. Evidência: `auth.test.js`, não executado aqui |
| RT03 | Contrato do `json-server` diverge da API | Tela do M1 quebra com a API | Divergência só na documentação; o `json-server` foi retirado do fluxo. Quebra de tela não verificada | Um payload por coleção. Evidência: não consta |
| RT04 | Código de IA não explicável | Código não explicável ou regressão | Sem informação | Revisão cruzada. Evidência: não consta |
| RT05 | Compra grava venda errada | Venda difere do carrinho | Não se aplica ainda: não há fluxo de compra. O risco real é outro: o pacote está ausente | Casos de teste. Evidência: não consta |
| RG01 | Ausência de integrante | Integrante abaixo da carga por duas semanas | Sem informação | Redistribuir e cortar escopo. Evidência: não consta |
| RG02 | Pedido fora da EAP | Pedido acima de 4 h fora da EAP | **Parcial:** o chat (MUD-01) está só no README; não há código dele no repositório, então nenhuma hora de implementação foi gasta. Horas de documentação não informadas | Registrar como trabalho futuro, ou trocar por item equivalente com aprovação. O pedido não consta |
| RG03 | Artefato de gestão rejeitado | Artefato rejeitado | Sem informação | Corrigir itens obrigatórios. Evidência: não consta |
| RG04 | Decisão ou aceite atrasa perto do marco | Decisão aberta a 48 h do marco | **Disparou para o M1:** o aceite devia estar registrado na S8 e segue aberto | Escalar ao patrocinador: é a seção 8 deste relatório |

**Contingência:** só é consumida contra risco registrado (plano, seção 8). Os atrasos das Q-01 a Q-03 e a ausência do 1.5.6 não têm risco nomeado, então não consomem contingência. O 1.5.6 não se enquadra em nenhum risco existente, e o registro precisa de um risco novo ou de um pedido de mudança para tratá-lo. Antes de usar as horas, o time precisa dizer qual. A fatia do RG04 (3 h) está nomeada, mas o consumo não foi apurado.

**O conjunto ainda entrega o M2?** O plano já registra que o pior caso de RT01 e RT02 juntos (28 h) não cabe nas 16 h de programação reservadas. Se o atraso do M2 da PSW for confirmado, a decisão de cortar escopo ou encerrar antes do M2 é do patrocinador (seção 8).

## 7. Questões e mudanças

| ID | Tipo | Descrição | Dono | Prazo original | Impacto | Situação em 16/11 |
| --- | --- | --- | --- | --- | --- | --- |
| Q-01 | Questão | Executar o protótipo e registrar o roteiro 1.4.1–1.4.9 | Thiago (1.4.9) | 13/10/2026 | Escopo | Vencida há 34 dias; resultado não consta. O repositório atual já não roda sobre o `json-server`, então o roteiro precisa do commit `303b82e` |
| Q-02 | Questão | Botão "Finalizar compra" sem ação; confirmar no 1.5.6 (M2) | Lorenzo (executa); Gabriel (presta contas) | 13/10/2026 | Escopo e prazo (antecede o D15) | **Confirmada no código** em 16/11: sem tela e sem rota de compra. Vira lacuna de escopo; o que falta é decidir o tratamento (seção 8) |
| Q-03 | Questão | Iniciar o apontamento de horas por aluno e atividade | Bernardo | 13/10/2026 | Custo | Parcial: horas por equipe informadas em 16/11 (258 h); falta o detalhe por aluno e por atividade |
| MUD-01 | Mudança | Chat fora da EAP, sem pedido de mudança | Jose Luka (registro); PSW (pedido) | 26/10/2026 | Escopo, prazo e custo; horas não informadas | Vencida há 21 dias; pedido e decisão não constam |
| Q-04 | Questão | CR, IDC e VA não calculados | Bernardo (Q-03) | 02/11/2026 | Custo | CR calculado (R$ 4.862,31). IDC e VA seguem abertos, por falta de aceite de pacote |
| Q-05 | Questão (nova) | Aceite ou recusa do M1 sem registro (1.1.3) | Thiago | Semana 8 (05–06/10/2026) | Escopo e custo (a parcela simulada do M1, R$ 3.085,30, depende do aceite) | Vencida há 41 dias; decisão pendente com o patrocinador |
| Q-06 | Questão (nova) | M2 da PSW previsto para 10/11: demonstração e material não constam | Walter (1.6, presta contas) | 10/11/2026 | Prazo e escopo | Vencida há 6 dias; a confirmar com a PSW |

## 8. Decisões pedidas ao patrocinador

| Decisão | Opções | Efeito em horas |
| --- | --- | --- |
| Chat (MUD-01), prazo original 26/10/2026 | A: aprovar a inclusão no escopo. B: recusar e manter só como trabalho futuro, no README | Não informado; depende do pedido da PSW. **Recomendação da GPTI: B**, pois o plano prevê registrar como trabalho futuro (RG02), a reserva gerencial não autoriza escopo novo e a PSW não tem folga |
| Aceite do M1 (Q-05) | A: aceitar 1.4.1–1.4.8 se a execução (Q-01) confirmar a leitura do código, como recomendou o SR1. B: não aceitar até a execução | Não informado |
| Aceite do M2, previsto para 30/11/2026, com o 1.5.6 ausente | A: manter a data e aceitar só o que for demonstrado, registrando o 1.5.6 e o 1.6.2 como "não passou" (como prevê o termo). B: manter o escopo e dar prazo para a PSW entregar o 1.5.6 (9 h de linha de base no D13), tirando acabamento de interface se faltar tempo. C: encerrar antes do M2, se B não couber | Não informado; sem horas apontadas, a GPTI não consegue dizer quanto cabe. **Recomendação da GPTI: A ou B, conforme a PSW confirmar se entrega o 1.5.6 antes do aceite** |

**Pauta:** o plano (RG04) manda fechar a pauta uma semana antes do marco. Para o aceite do M2 em 30/11/2026, isso cai em 23/11/2026.

## 9. Próximas ações

Os prazos originais já passaram e nenhum prazo novo foi pactuado. A coluna "Prazo" fica em aberto até cada dono confirmar a sua data.

| Ação | Responsável | Prazo |
| --- | --- | --- |
| Confirmar se o SR2 chegou ao patrocinador e reenviar as decisões (seção 5) | Thiago | A repactuar com o dono |
| Executar o protótipo e registrar o roteiro 1.4.1–1.4.9 (Q-01) | Thiago | A repactuar com o dono |
| Dizer se o 1.5.6 será entregue antes de 30/11 e definir como o cliente PF cria a venda (hoje só `vendas:write` cria venda, e o PF não o tem); registrar o risco ou a mudança correspondente | Gabriel (regra no servidor) e Lorenzo (tela) | A repactuar com o dono |
| Detalhar as horas informadas por aluno e por atividade (Q-03) e registrar os aceites que permitem calcular VA e IDC (Q-04) | Bernardo | A repactuar com o dono |
| Abrir o pedido de mudança do chat ou retirá-lo do README (MUD-01) | PSW (Walter); registro: Jose Luka | A repactuar com o dono |
| Informar a situação do M2 da PSW e o que será demonstrado em 30/11 (Q-06) | Walter | A repactuar com o dono |
| Corrigir o README: pendências (JSON Server e "API não aplica autorização"), "Estrutura" (`models/` Mongoose que não existe), imagem do chat em "Protótipos"; apagar ou explicar `frontendd/server/db.json` | Walter | A repactuar com o dono |
| Executar os testes do backend e os casos do dicionário (1.5.4, 1.5.5, 1.5.7) com MongoDB real e registrar passou/falhou | Thiago (1.7.1) e Gabriel | A repactuar com o dono |
| Registrar os gatilhos disparados (RG04) e os riscos com evidência no registro | Jose Luka | A repactuar com o dono |
