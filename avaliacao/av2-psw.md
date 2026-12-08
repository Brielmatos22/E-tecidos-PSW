# AV2 de PSW — E-tecidos

Repositório: `Brielmatos22/E-tecidos-PSW`, branch `main`, commit `efc15a7b`.

A nota do produto é a do grupo. Quem não tem commit em código da aplicação de 07/10 até 08/12 às 18:30 recebe 60% dessa nota.

| Aluno | Nota | Observação |
| --- | ---: | --- |
| Walter Henrique de Avila Goncalves | 91 |  |
| Gabriel de Matos Peixoto da Conceicao | 91 |  |
| Lorenzo Silva da Torre | 55 | Sem commit no repositório no período |

## Nota do produto: 91/100

| Bloco | Pontos | Máximo |
| --- | ---: | ---: |
| API e persistência | 22 | 25 |
| Validação | 13 | 15 |
| JWT | 26 | 30 |
| Acesso ao dado | 30 | 30 |

## Pontos e arquivos

| Item | Arquivo | O que foi visto | Pontos |
| --- | --- | --- | ---: |
| Express com as rotas do app | `backend/src/routers/`, `controllers/dataController.js` | Produtos, vendas, contas, compras e autenticação. Dois cadastros da tela falham (ver "Observações") | 5/8 |
| Dado sobrevive ao reinício | `backend/prisma/schema.prisma` | Prisma com MongoDB | 12/12 |
| Front chama a API | `frontendd/src/utils/api.js` | Chamadas em `/api` com o token | 5/5 |
| Zod no front | `frontendd/src/hooks/useLoginForm.js` | Só o formulário de login usa Zod. Cadastro, produtos, vendas e contas usam apenas atributos HTML | 3/5 |
| Zod no back | `backend/src/validation/schemas.js`, `middleware/validate.js` | Schemas em cadastro, login, compra e CRUDs | 7/7 |
| Erro na resposta | `middleware/errorHandler.js` | 400 com mensagem e lista de campos; a tela exibe a mensagem | 3/3 |
| Login e registro | `routers/auth.js`, `pages/Login.jsx`, `pages/Cadastro.jsx` | Tela e rota | 8/8 |
| Senha com hash | `utils/HashPassword.js` | `scrypt` do Node com sal por usuário | 6/6 |
| Token, reenvio e sair | `auth/jsx/AuthContext.jsx`, `utils/api.js` | Token no `sessionStorage`; sair remove | 8/8 |
| Renovação | `middleware/auth.js`, `utils/api.js` | Não há rota. O middleware devolve token novo no cabeçalho `X-Access-Token` na última hora de validade. O mecanismo pode entregar o token de um usuário à sessão de outro | 4/8 |
| Dono vem do token, lista filtrada | `controllers/dataController.js` | Fornecedor vê só os próprios produtos e vendas; `fornecedorId` enviado no corpo é ignorado | 10/10 |
| Sem token, 401 | `middleware/auth.js` | Conferido | 5/5 |
| Recurso alheio | `controllers/dataController.js` | 404 para outro fornecedor; 403 sem permissão | 10/10 |
| Tela por perfil | `App.jsx`, `auth/jsx/RequirePermission.jsx` | Administrador, fornecedor e cliente com telas próprias | 5/5 |

## O que foi executado

MongoDB 8 em Docker como replica set, `npm run db:push` (o projeto não tem migrações), `npm run seed`, API e Vite em Node 20. Dois fornecedores e dois clientes cadastrados.

| Execução | Resultado |
| --- | --- |
| Cadastro dos quatro usuários; e-mail repetido | 201; 409 |
| Cadastro com e-mail e senha inválidos | 400 com os campos |
| Login; senha errada | 200 com token; 401 |
| Senha no banco | `scrypt$sal$hash` |
| `POST /api/auth/refresh` e `/renew` | 404, não há rota |
| Token com 2 h restantes; 30 min; vencido | sem renovação; token novo de 8 h que funciona; 401 |
| Renovação pela tela | token trocado no `sessionStorage` |
| Reinício da API e do banco | login, produto e venda continuam |
| Fornecedor B em produto de A: GET, PUT, PATCH, DELETE | 404 |
| Fornecedor B em venda de A: GET; PATCH | 404; 403 |
| Cliente em vendas, contas e criação de produto | 403 |
| Sem token em vendas, contas, produtos e compras; token adulterado | 401 |
| Compra com preço e cliente forjados no corpo | servidor usa o preço do banco e o nome do token |
| Duplo clique (80 ms) em "criar produto" e "Finalizar compra" | um registro |
| Sair | sessão removida |
| Fornecedor B cria produto com o título de um produto de A | "Já existe um registro com esses dados." |
| Administrador cria duas contas de pessoa física pela tela | a primeira grava como `PF-NaN`; a segunda falha com 409 |
| Cliente com token renovado sai; administrador entra no mesmo navegador | a tela mostra o administrador, mas o token guardado é o do cliente |

Os tokens perto do vencimento foram gerados com o segredo local do teste, para não esperar 7 horas.

## Observações

- Renovação do token: não há rota de renovação; há renovação automática pelo cabeçalho. `GET /api/produtos` responde com `ETag` e o cabeçalho `X-Access-Token` fica no cache HTTP do navegador. Quando outro usuário recebe a mesma lista, a resposta 304 reaproveita o cabeçalho antigo e `utils/api.js` substitui o token da nova sessão. No teste, o administrador passou a usar o token do cliente anterior e recebeu 403 nas contas.
- Criação de conta pelo administrador: `hooks/useAdminContas.js` calcula o próximo número a partir do id. Contas vindas do cadastro público têm id hexadecimal, e o resultado é `NaN`.
- Produto com título repetido entre fornecedores: `hooks/useAdminProdutos.js` gera o id a partir do título olhando só os produtos do próprio fornecedor, e o id é único no banco inteiro.
- `utils/api.js` guarda as listas no `localStorage`, inclusive as contas com CPF e CNPJ, e sair não apaga.
- A venda guarda o nome do cliente, não o id da conta; o cliente não tem tela com os próprios pedidos.
