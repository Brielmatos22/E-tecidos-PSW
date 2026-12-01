const assert = require("node:assert/strict");
const { test } = require("node:test");
const jwt = require("jsonwebtoken");
const prisma = require("../src/config/prisma");
const { startServer } = require("../test-support/server");

const secret = "test-secret-with-more-than-thirty-two-characters";

function mockSession(tipo) {
  prisma.user.findUnique = async () => ({
    id: "USR-TEST",
    nome: "Marina Teste",
    email: "marina@example.com",
    tipo,
    contaId: tipo === "admin" ? null : "PF-001",
    permissoes: tipo === "admin" ? ["vendas:read", "vendas:write"] : [],
  });
  prisma.accountPhysical.findUnique = async () => ({ status: "ativa" });
  return jwt.sign({ sub: "USR-TEST", tipo }, secret, { expiresIn: "8h" });
}

test("POST /compras grava vendas com preço, cliente e fornecedor definidos pelo servidor", async () => {
  const baseUrl = await startServer();
  const original = {
    secret: process.env.JWT_SECRET,
    findUser: prisma.user.findUnique,
    findAccount: prisma.accountPhysical.findUnique,
    findProducts: prisma.product.findMany,
    transaction: prisma.$transaction,
  };
  const saved = [];
  process.env.JWT_SECRET = secret;

  prisma.product.findMany = async ({ where }) =>
    [
      { id: "linho", preco: 58, fornecedorId: "PJ-001" },
      { id: "algodao", preco: 32, fornecedorId: "PJ-002" },
    ].filter((product) => where.id.in.includes(product.id));
  prisma.$transaction = async (callback) => callback({
    sale: {
      findMany: async () => [{ id: "V-1048" }, { id: "V-9002" }],
      create: async ({ data }) => {
        saved.push(data);
        return { mongoId: "x", ...data };
      },
    },
  });

  const post = (token, body) => fetch(`${baseUrl}/api/compras`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const valid = { itens: [{ id: "linho", quantidade: 2 }, { id: "algodao", quantidade: 3 }], pagamento: "Pix" };

  try {
    assert.equal((await post(null, valid)).status, 401);

    assert.equal((await post(mockSession("admin"), valid)).status, 403);
    assert.equal((await post(mockSession("juridica"), valid)).status, 403);

    const customerToken = mockSession("fisica");
    assert.equal((await post(customerToken, { itens: [], pagamento: "Pix" })).status, 400);
    assert.equal((await post(customerToken, { ...valid, pagamento: "Fiado" })).status, 400);
    assert.equal((await post(customerToken, { itens: [{ id: "inexistente", quantidade: 1 }], pagamento: "Pix" })).status, 400);
    assert.equal(saved.length, 0);

    const response = await post(customerToken, {
      ...valid,
      valor: 1,
      cliente: "Outra Pessoa",
      fornecedorId: "PJ-999",
    });
    assert.equal(response.status, 201);

    const body = await response.json();
    assert.equal(body.vendas.length, 2);
    assert.equal(body.subtotal, 212);
    assert.equal(body.vendas[0].mongoId, undefined);

    assert.deepEqual(saved.map((sale) => sale.id), ["V-9003", "V-9004"]);
    assert.deepEqual(saved.map((sale) => sale.valor), [116, 96]);
    assert.deepEqual(saved.map((sale) => sale.fornecedorId), ["PJ-001", "PJ-002"]);
    assert.ok(saved.every((sale) => sale.cliente === "Marina Teste" && sale.tipo === "fisica" && sale.status === "Pendente"));
  } finally {
    process.env.JWT_SECRET = original.secret;
    prisma.user.findUnique = original.findUser;
    prisma.accountPhysical.findUnique = original.findAccount;
    prisma.product.findMany = original.findProducts;
    prisma.$transaction = original.transaction;
  }
});
