const prisma = require("../config/prisma");

function today() {
  return new Date().toISOString().slice(0, 10);
}

function nextSaleNumber(sales) {
  const numbers = sales
    .map(({ id }) => /^V-(\d+)$/.exec(id))
    .filter(Boolean)
    .map((match) => Number(match[1]));
  return Math.max(1000, ...numbers) + 1;
}

function toMoney(value) {
  return Math.round(value * 100) / 100;
}

function serialize({ mongoId, ...sale }) {
  return sale;
}

// Cada item do carrinho vira uma venda. Preço, fornecedor e cliente vêm do
// servidor (banco e token), nunca do corpo da requisição.
async function createPurchase(req, res, next) {
  try {
    const { itens, pagamento } = req.validatedBody;

    const quantities = new Map();
    for (const { id, quantidade } of itens) {
      quantities.set(id, (quantities.get(id) ?? 0) + quantidade);
    }

    const products = await prisma.product.findMany({
      where: { id: { in: [...quantities.keys()] } },
    });
    if (products.length !== quantities.size) {
      return res.status(400).json({ message: "Há produtos no carrinho que não estão mais disponíveis." });
    }

    const vendas = await prisma.$transaction(async (transaction) => {
      const existing = await transaction.sale.findMany({ select: { id: true } });
      let number = nextSaleNumber(existing);
      const created = [];

      for (const product of products) {
        const metros = quantities.get(product.id);
        created.push(await transaction.sale.create({
          data: {
            id: `V-${number}`,
            data: today(),
            cliente: req.user.nome,
            tipo: "fisica",
            produto: product.id,
            metros,
            status: "Pendente",
            pagamento,
            valor: toMoney(product.preco * metros),
            fornecedorId: product.fornecedorId,
          },
        }));
        number += 1;
      }
      return created;
    });

    const subtotal = toMoney(vendas.reduce((soma, venda) => soma + venda.valor, 0));
    return res.status(201).json({ vendas: vendas.map(serialize), subtotal });
  } catch (error) {
    return next(error);
  }
}

module.exports = { createPurchase };
