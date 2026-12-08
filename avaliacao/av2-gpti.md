# AV2 de GPTI

Repositório: https://github.com/Brielmatos22/E-tecidos-PSW

A nota abaixo soma os três relatórios e o termo de encerramento. A nota é do grupo.

| Aluno | Nota |
| --- | ---: |
| Bernardo Monteiro Rodrigues Lima | 67/100 |
| Jose Luka de Miranda Goncalves | 67/100 |
| Thiago Athanasio Barreto da Rocha Petitinga | 67/100 |

| Relatório | Arquivo | Nota |
| --- | --- | ---: |
| Status Report 1 | `gerencia/status-report-1.md` | 20/25 |
| Status Report 2 | `gerencia/status-report-2.md` | 5/25 |
| Status Report 3 | `gerencia/status-report-3.md` | 20/25 |
| Termo de encerramento | `gerencia/relatorio-de-encerramento.md` | 22/25 |

## Status Report 1 — 20/25

São 3 pontos de data e período, 4 de situação geral, 4 de escopo do marco 1, 3 de requisitos, 3 de questões e mudanças e 3 de próximas ações.

**O que custou pontos.** Escopo do marco 1 (4 pontos): a tabela da seção 2 segue o dicionário pacote a pacote, mas os oito pacotes de 1.4.1 a 1.4.8 estão como "Pendente de execução". A seção 1 admite que "a verificação por execução... ainda não foi concluída". A validação do M1 era rodar o frontend sobre o `json-server` e reproduzir cada critério observável. Isso daria passou ou falhou, e também mostraria defeitos de qualidade que a leitura do código não pega, como o link "Esqueci a senha" sem ação. Requisitos (1 ponto): a matriz da seção 4 marca REQ-01, REQ-02 e REQ-06 como "Atendido no código". Um requisito só fica atendido quando o teste confirma; antes disso, o certo era "pendente de verificação".

**O que ficou bom.** Vocês acharam o chat descrito no README sem pacote na EAP e o registraram como mudança não solicitada (MUD-01), com dono e prazo. A matriz separa o que vale para o M1 do que só fecha no M2 ("Atendido no frontend; API só no M2").

**Para melhorar.** A recomendação de aceite apareceu só na seção 6 e veio condicionada ("se a execução confirmar"). Abram o relatório com ela e com o fato que a sustenta. A Decisão 2 não tem data própria. Toda decisão pedida ao patrocinador precisa de prazo. Este relatório só entrou no repositório em 30/11: o lugar de cada relatório é o GitHub, na data da entrega.

## Status Report 2 — 5/25

São 3 pontos de escopo, 0 de prazo, 0 de custo, 0 de recursos e 2 de decisão.

**O que custou pontos.** Prazo (6 pontos), custo (9) e recursos (3): o texto diz que "cronograma, valor agregado, previsão e recursos ficaram de fora" porque o cronograma da AV1 e as horas não foram fornecidos. Só que o cronograma e o orçamento estão no plano de projeto de vocês (seções 5.4 e 6, versão de 05/10). A aula pediu duas coisas para esse caso. A primeira era assumir o desempenho até a AV1 como o planejado e dizer isso no texto. A segunda era insistir na coleta das horas a partir daí. Com isso dava para montar a tabela por atividade (ID, responsável, datas planejadas e reais, restante, semáforo, caminho crítico e data do M2), escolher uma regra de crédito e calcular VP, VA, CR, IDP, IDC e ENT com as fórmulas. Recursos pediam as horas por pessoa de PSW e GPTI e se o restante cabia até o M2. Escopo (1 ponto): a seção 2 só repete o que o README declara, tudo "Não demonstrado", sem comparar o planejado até 02/11 com o que foi feito no GitHub. Decisão (1 ponto): as opções da seção 4 têm efeito em horas "Não informado".

**O que ficou bom.** O relatório não inventa números e diz claramente o que falta. A tabela de questões da seção 3 tem dono, prazo, impacto e situação de cada item.

**Para melhorar.** Quando um dado falta, o relatório não para: assume uma premissa explícita, calcula e registra a premissa. Prazo vencido também precisa de prazo novo; na seção 5, as ações seguem com "13/10/2026 (original)" em 02/11.

## Status Report 3 — 20/25

São 5 pontos de escopo, prazo e custo, 5 de partes interessadas, 5 de comunicações e 5 de riscos.

**O que custou pontos.** Escopo, prazo e custo (2 pontos). Um ponto pela verificação: a seção 2 confere o backend só "por leitura", e o texto avisa que "nada foi executado". Outro ponto pela conta: a seção 3 deixa "valor agregado, IDC e IDP" como "Não calculados". Com uma regra de crédito para o projeto todo e as horas até a AV1 tomadas como planejadas, esses índices saíam com a conta. Partes interessadas (1 ponto): a seção 4 avalia PSW e GPTI como equipes. O engajamento é individual, inclusive o da gerência, e se prova com commit. Lorenzo, por exemplo, não tem commit no projeto. Comunicações (1 ponto): na tabela da seção 5, as colunas "Enviada" e "Recebida" dizem "Não consta nos materiais" ou "Sem ata nos materiais" em todas as linhas. Nenhuma comunicação foi provada. Riscos (1 ponto): a coluna de resposta da seção 6 repete o plano ("Estudo e pareamento na S9", "Revisão cruzada") e termina com "Evidência: não consta" em quase todos os riscos.

**O que ficou bom.** A seção 2 confirma no código que o 1.5.6 (finalizar compra) não existe e explica a causa: só `vendas:write` cria venda, e o cliente PF não tem essa permissão. A seção 8 leva o problema ao patrocinador com opções.

**Para melhorar.** Comunicação: a ata prova a reunião, e o e-mail ou a mensagem enviada prova o envio. Guardem esse registro com a data. O diagnóstico do fim da seção 5 está certo (sem envio, a falha é de comunicação; com envio, é de resposta), mas precisava fechar com o fato.

Riscos: para cada risco, registrem a situação, a resposta executada e se ela funcionou. Registrem também a reserva consumida e a restante, a situação geral de risco e os riscos novos. O 1.5.6 ausente pedia um risco novo ou um pedido de mudança, como o próprio texto reconhece.

As horas informadas (54 h para cada aluno de PSW e 32 h para cada um de GPTI) são exatamente a alocação do plano. Um número assim precisa vir de apontamento real, porque dado que não confere pesa contra o relatório.

## Termo de encerramento — 22/25

O arquivo está em `gerencia/relatorio-de-encerramento.md`, na `main`.

As duas portas passam. As lições aprendidas estão na seção 10. A seção 13 (Aceite) tem a tabela `| Papel | Nome | Registro | Data |`, com a linha `| Patrocinador | Prof. Diogo Mendonça | Ciência e decisão sobre a seção 9 |  |`. A seção 13 (Aceite) tem uma linha para o patrocinador registrar a decisão, e ela foi aceita como o campo de assinatura. Num próximo termo, a coluna deve se chamar Assinatura e dizer que é para o patrocinador assinar para encerrar o projeto.

São 5 pontos do termo de abertura, 4 das seis áreas, 3 do que ficou de fora, 5 de desempenho e arquivo e 5 de lições.

**O que custou pontos.** Seis áreas (2 pontos): comunicações não têm revisão de mensagem enviada e recebida; o texto só diz que os relatórios "foram entregues pelo Teams". Na seção 8, RT01, RT05 e RG04 ocorreram e ficaram sem resposta fechada: RT01 tem "Não há registro da resposta planejada", RT05 tem "Nenhuma", e RG04 continua escalado ao patrocinador. Risco tem que estar encerrado no termo. O que ficou de fora (1 ponto): a MUD-01 terminou "Sem decisão do patrocinador", e a compra continua à espera da opção A ou B da seção 9. O que sai do escopo precisa de solicitação de mudança, ou de cancelamento registrado no próprio termo, com a condição e a causa.

**O que ficou bom.** Desta vez vocês executaram o aceite: 15 testes passaram, e o roteiro em `evidencias/` deu 18 verificações que passaram e 1 que falhou (a compra). Isso transformou a leitura do SR3 em fato. A seção 6 mostra a regra 0/100, o VA por atividade e os índices com a conta. As lições da seção 10 têm fato, causa e o que fazer da próxima vez, por exemplo apontar as horas por pessoa e por atividade desde a semana 1.

**Para melhorar.** A seção 6 dá crédito aos G09–G11 "pela entrega dos três Status Reports", sem aceite, enquanto a regra 0/100 exige aceite. As 258 h de CR continuam idênticas ao plano, e a própria seção 5 mostra que os commits não batem com essa distribuição. Os documentos vivos precisam estar atualizados no GitHub ao longo do projeto, não só no encerramento. Na seção 3, a causa do objetivo não atingido (a D13 nunca começou e não tinha dono ativo) só aparece nas seções 5 e 10; ela fica melhor ao lado do objetivo.

**Conferência com o código.** O termo informa a versão avaliada (`033ce1b`, 18/11), e nela a finalização de compra não existia. A compra entrou na `main` em 01/12 (commit `efc15a7`, rota `POST /compras`), depois do termo e antes do prazo da entrega. Quando o produto muda depois do corte, o termo precisa ser atualizado, ou registrar que a mudança ficou fora da avaliação.
