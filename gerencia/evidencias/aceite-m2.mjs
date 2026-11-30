// Roteiro de aceite do M2 (GPTI, 30/11/2026). Confere a API contra o dicionário da EAP.
// Como rodar: suba MongoDB e API pelo caminho npm do README, rode o seed e depois
//   BASE=http://localhost:3000/api node gerencia/evidencias/aceite-m2.mjs fase1
//   (reinicie a API)
//   BASE=http://localhost:3000/api node gerencia/evidencias/aceite-m2.mjs fase2
// Rode a fase 1 uma vez por banco limpo: ela cadastra contas com CPF e CNPJ fixos.
const BASE = process.env.BASE ?? "http://localhost:8080/api";
const fase = process.argv[2] ?? "fase1";
const out = [];

async function call(method, path, { token, body } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* sem corpo */ }
  return { status: res.status, data };
}

function check(id, desc, ok, detalhe) {
  out.push(`${ok ? "PASSOU" : "FALHOU"} | ${id} | ${desc} | ${detalhe}`);
}

async function login(email, senha) {
  const r = await call("POST", "/auth/login", { body: { email, senha } });
  return r;
}

if (fase === "fase1") {
  const h = await call("GET", "/health");
  check("1.3.3", "API responde rota de verificação", h.status === 200, `GET /health -> ${h.status}`);

  const admin = await login("admin@e-tecidos.com.br", "Admin@123");
  const forn = await login("compras@casaaurora.exemplo.com", "Fornecedor@123");
  const cli = await login("marina.albuquerque@exemplo.com", "Cliente@123");
  check("1.4.3/1.5.4", "Três usuários de demonstração entram", [admin, forn, cli].every((r) => r.status === 200),
    `admin ${admin.status}, fornecedor ${forn.status}, cliente ${cli.status}`);
  if (admin.status !== 200) { console.log(out.join("\n")); process.exit(0); }
  const tA = admin.data.token, tF = forn.data.token, tC = cli.data.token;

  const errada = await login("admin@e-tecidos.com.br", "Errada@123");
  check("1.5.4", "Login com senha errada é recusado", errada.status === 401, `-> ${errada.status}`);

  const prods = await call("GET", "/produtos");
  check("1.4.1/1.6.1", "Catálogo vem da API Express", prods.status === 200 && prods.data.length > 0, `${prods.data?.length} produtos`);

  const semToken = await call("GET", "/vendas");
  check("1.5.5", "Chamada sem JWT a vendas é recusada", semToken.status === 401, `-> ${semToken.status}`);
  const cliVendas = await call("GET", "/vendas", { token: tC });
  check("1.6.3", "Cliente PF não lê vendas direto na API", cliVendas.status === 403, `-> ${cliVendas.status}`);
  const fornContas = await call("GET", "/contasPessoaFisica", { token: tF });
  check("1.6.3", "Fornecedor não abre contas direto na API", fornContas.status === 403, `-> ${fornContas.status}`);
  const admContas = await call("GET", "/contasPessoaJuridica", { token: tA });
  check("1.5.2", "Administrador lê contas PJ", admContas.status === 200, `-> ${admContas.status}, ${admContas.data?.length} contas`);

  const fVendas = await call("GET", "/vendas", { token: tF });
  const contaF = forn.data.user.contaId;
  const soDele = Array.isArray(fVendas.data) && fVendas.data.every((v) => v.fornecedorId === contaF);
  const aVendas = await call("GET", "/vendas", { token: tA });
  check("1.5.3", "Fornecedor consulta só as próprias vendas", fVendas.status === 200 && soDele,
    `fornecedor vê ${fVendas.data?.length} de ${aVendas.data?.length} vendas, todas de ${contaF}: ${soDele}`);
  const fCriaVenda = await call("POST", "/vendas", { token: tF, body: { id: "V-9001", data: "2026-11-30", cliente: "Teste", tipo: "fisica", produto: prods.data[0].id, metros: 1, status: "Pago", pagamento: "Pix", valor: 10 } });
  check("1.5.3", "Fornecedor não cria venda", fCriaVenda.status === 403, `-> ${fCriaVenda.status}`);

  let outro = prods.data.find((p) => p.fornecedorId !== contaF);
  if (!outro) {
    const c = await call("POST", "/produtos", { token: tA, body: { id: "cetim-outro-fornecedor", titulo: "Cetim de outro fornecedor", resumo: "Produto do PJ-002", detalhe: "Criado pelo administrador no roteiro", imagem: "https://example.com/c.jpg", alt: "Cetim", preco: 40, custoPorMetro: 15, fornecedorId: "PJ-002" } });
    check("1.4.6/1.5.1", "Administrador cria produto para outro fornecedor", [200, 201].includes(c.status) && c.data?.fornecedorId === "PJ-002", `-> ${c.status}, fornecedorId=${c.data?.fornecedorId}`);
    outro = c.data;
  }
  const fProds = await call("GET", "/produtos", { token: tF });
  check("1.4.6", "Fornecedor autenticado vê só os próprios produtos", fProds.data.every((p) => p.fornecedorId === contaF),
    `fornecedor vê ${fProds.data.length} produtos, todos de ${contaF}: ${fProds.data.every((p) => p.fornecedorId === contaF)}`);
  const fAlteraOutro = await call("PATCH", `/produtos/${outro.id}`, { token: tF, body: { preco: 1 } });
  check("1.5.1", "Fornecedor não altera produto de outro fornecedor", [403, 404].includes(fAlteraOutro.status), `PATCH ${outro.id} -> ${fAlteraOutro.status}`);
  const fCria = await call("POST", "/produtos", { token: tF, body: { id: "tricoline-de-aceite", titulo: "Tricoline de aceite", resumo: "Teste de aceite do M2", detalhe: "Criado pelo roteiro de aceite", imagem: "https://example.com/t.jpg", alt: "Tricoline", preco: 30, custoPorMetro: 12, fornecedorId: "PJ-999" } });
  check("1.5.1", "Fornecedor cria produto, com fornecedorId da própria conta", [200, 201].includes(fCria.status) && fCria.data?.fornecedorId === contaF,
    `-> ${fCria.status}, fornecedorId=${fCria.data?.fornecedorId}`);

  // Compra: o cliente PF não tem rota para gravar venda.
  const cliCompra = await call("POST", "/vendas", { token: tC, body: { id: "V-9002", data: "2026-11-30", cliente: "Marina", tipo: "fisica", produto: prods.data[0].id, metros: 2, status: "Pago", pagamento: "Pix", valor: 445 } });
  check("1.5.6/1.6.2", "Cliente PF finaliza compra e a venda é gravada", cliCompra.status === 201, `POST /vendas como cliente -> ${cliCompra.status} (não há outra rota de compra)`);

  const novo = await call("POST", "/auth/cadastrar", { body: { tipo: "fisica", email: "aceite.m2.v2@exemplo.com", senha: "Aceite@2026", nome: "Cliente de Aceite", cpf: "529.982.247-25", nascimento: "2000-01-15", endereco: "Rua do Aceite, 12" } });
  const novoLogin = await login("aceite.m2.v2@exemplo.com", "Aceite@2026");
  check("1.5.4", "Cadastro novo é gravado e entra em seguida", novo.status === 201 && novoLogin.status === 200, `cadastro ${novo.status}, login ${novoLogin.status}`);
  const novoPJ = await call("POST", "/auth/cadastrar", { body: { tipo: "juridica", email: "aceite.pj.v2@exemplo.com", senha: "Aceite@2026", razaoSocial: "Aceite Tecidos Ltda", cnpj: "11.222.333/0001-81", localizacao: "Rio de Janeiro", descricao: "Fornecedor de aceite" } });
  check("1.5.4", "Cadastro PJ pela API", novoPJ.status === 201, `-> ${novoPJ.status}`);
} else {
  const p = await call("GET", "/produtos");
  const achou = p.data?.find((x) => x.titulo === "Tricoline de aceite");
  check("1.5.7/1.3.4", "Produto gravado continua depois de reiniciar a API", Boolean(achou), achou ? `id ${achou.id}` : "não encontrado");
  const l = await login("aceite.m2.v2@exemplo.com", "Aceite@2026");
  check("1.5.7", "Conta cadastrada continua depois de reiniciar a API", l.status === 200, `login -> ${l.status}`);
}
console.log(out.join("\n"));
