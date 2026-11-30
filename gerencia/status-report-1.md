# Status Report 1 — Escopo do Marco 1

**Projeto:** E-tecidos  
**Data de status (corte da entrega PSW):** 06/10/2026, commit `303b82e` (Walter, 14:07)  
**Período coberto:** semanas letivas 1 a 8 (03/08 a 06/10/2026)  
**Linha de base usada:** declaração do escopo (plano 4.1), EAP (plano 2) e [dicionário da EAP](dicionario-eap.md), versão 1.0 de 05/10/2026  
**Elaborado por:** Equipe GPTI — Grupo J (Bernardo, Jose Luka, Thiago)

> A equipe GPTI verifica e recomenda. O aceite formal é do patrocinador.

## 1. Situação geral: AMARELO

O frontend do M1 sobre o `json-server` cobre catálogo, carrinho, login, guardas de rota e painel administrativo. Amarelo porque: (a) a verificação por execução na máquina da equipe GPTI ainda não foi concluída — a conferência abaixo foi feita pela leitura do código no commit de corte; (b) o README descreve um chat (`/chat`) que não está na EAP e não existe em `src/pages` nem nas rotas; (c) o cadastro não grava usuário, o que já estava previsto para o M2.

## 2. Escopo verificado — pacote a pacote (1.4)

Legenda: **Passou** = critério atendido · **Falhou** = critério não atendido · **Não demonstrado** = não foi possível verificar · **Pendente de execução** = conferido no código, falta rodar.

| Pacote | Critério observável (dicionário) | Resultado | Evidência | Recomendação |
|---|---|---|---|---|
| 1.4.1 Catálogo e detalhe | Produtos vêm da API simulada; detalhe abre e fecha | Pendente de execução | `Index.jsx`, `ProdutoCard.jsx`, `api.js` | Aceitar após execução |
| 1.4.2 Carrinho | Incluir, alterar, remover, limpar atualizam subtotal, frete R$ 25 e total; sem login vai para login | Pendente de execução | `useCarrinho.js`, `carrinho.js` (frete fixo 25), `RequireAuth.jsx` redireciona para `/login` | Aceitar após execução |
| 1.4.3 Login, cadastro e sessão | 3 usuários de demonstração entram; cadastro alterna PF/PJ | Pendente de execução | `Login.jsx`, `Cadastro.jsx`, `CampoDocumento.jsx`. O envio do cadastro só faz `console.log` (`useCadastroForm.js`) — gravação já está no 1.5.4 (M2) | Aceitar após execução |
| 1.4.4 Guardas de rota | PF não abre `/admin`; fornecedor não abre contas | Pendente de execução | `App.jsx` com `RequirePermission` por rota | Aceitar após execução |
| 1.4.5 Painel de vendas | Vendas com status; fornecedor só consulta | Pendente de execução | `Admin.jsx`, `useAdminVendas.js` | Aceitar após execução |
| 1.4.6 Gestão de produtos | Admin mantém todos; fornecedor só os do seu `fornecedorId` | Pendente de execução | `useAdminProdutos.js` (`escoparFornecedor`). Escopo só no frontend — README admite que a API não bloqueia | Aceitar no M1; bloqueio na API é 1.5.5 |
| 1.4.7 Contas PF e PJ | Admin consulta, edita, suspende e exclui | Pendente de execução | `AdminContas.jsx`, `configContasAdmin.json` | Aceitar após execução |
| 1.4.8 Layout responsivo | Cabeçalho, menu e rodapé em celular e desktop | Pendente de execução | `styles/mobile/*`, `layout.css`; correção do carrinho no cabeçalho em 06/10 | Aceitar após execução |
| 1.4.9 Demonstração do M1 | Roteiro 1.4.1–1.4.8 executado e limitações do mock no README | Passou (parte documental) / Não demonstrado (roteiro) | README tem seção de segurança e limitações; sem registro de roteiro executado | Registrar o roteiro na execução da GPTI |

Pacotes 1.2 e 1.3 do M1: 1.2.3 (contrato) e 1.3.1/1.3.2 (React e `json-server` com sementes) aparecem no README e em `scripts/build-db.js` — pendentes de execução. 1.3.3 e 1.3.4 (Express/MongoDB) são do M2.

## 3. Controle do escopo — as três perguntas

1. **O que está na EAP deste marco foi entregue?** Sim no código para 1.4.1 a 1.4.8; falta a execução e o roteiro de 1.4.9.
2. **O que foi entregue está na EAP?** Não totalmente: o **chat** (`/chat`, `/chat/:conversaId`), descrito no README de 06/10, não está na EAP e não há pedido de mudança. Os protótipos de tela em `docs/img` cabem em 1.2.4.
3. **O que foi entregue atende ao aceite?** A confirmar na execução. Pelo código, os critérios estão cobertos.

## 4. Requisitos do marco 1

| Requisito | Pacotes | Situação |
|---|---|---|
| REQ-01 Ver tecidos sem ir à loja | 1.4.1 | Atendido no código; executar |
| REQ-02 Montar pedido | 1.4.2 | Atendido no código; executar |
| REQ-04 Separar perfis | 1.4.4 | Atendido no frontend; API só no M2 |
| REQ-05 Fornecedor vê só os seus | 1.4.5, 1.4.6 | Atendido no frontend; API só no M2 |
| REQ-06 Gerir contas PF/PJ | 1.4.7 | Atendido no código; executar |
| REQ-03, 07, 08 | 1.5, 1.6 | Previstos para o M2 — fora deste marco |

## 5. Questões e mudanças

| ID | Tipo | Descrição | Dono | Prazo |
|---|---|---|---|---|
| Q-01 | Questão | Executar o protótipo na máquina da GPTI seguindo o README e registrar o roteiro 1.4.1–1.4.9 | Thiago | 13/10/2026 |
| Q-02 | Questão | Botão "Finalizar compra" sem ação — confirmar que fica no 1.5.6 (M2) | Lorenzo | 13/10/2026 |
| MUD-01 | Mudança não solicitada | Chat no README fora da EAP, sem pedido de mudança. PSW deve abrir pedido (pacote, horas, efeito no prazo) ou retirar do README | Jose Luka (registro) / PSW (pedido) | 26/10/2026 |
| Q-03 | Questão | Iniciar apontamento de horas por aluno e por atividade (D01–D15), com esforço restante, para o Status Report 2 | Bernardo | 13/10/2026 |

## 6. Próximas ações e decisões pedidas ao patrocinador

- **Decisão 1 (até 26/10/2026):** aprovar ou recusar a inclusão do chat no escopo, após o pedido de mudança da PSW.
- **Decisão 2:** aceite do M1 após a execução de Q-01. Recomendação da GPTI: **aceitar** os pacotes 1.4.1–1.4.8 se a execução confirmar a leitura do código.
- PSW inicia D10 (Express/MongoDB) na semana 9.
