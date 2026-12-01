const express = require("express");
const authRouter = require("./auth");
const produtosRouter = require("./produtosRouters");
const comprasRouter = require("./compras");
const { authenticate, requirePermission } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { collectionSchemasByName } = require("../validation/schemas");
const {
  listCollection,
  getRecord,
  createRecord,
  replaceRecord,
  updateRecord,
  deleteRecord,
} = require("../controllers/dataController");
const { getDatabaseStatus } = require("../controllers/dataController");

const router = express.Router();
const resources = {
  vendas: "vendas:read",
  contasPessoaFisica: "contas:manage",
  contasPessoaJuridica: "contas:manage",
};

router.get("/health", (_req, res) => res.json({ status: "ok" }));
router.get("/database", getDatabaseStatus);
router.use("/auth", authRouter);
router.use("/produtos", produtosRouter);
router.use("/compras", comprasRouter);

for (const [collection, permission] of Object.entries(resources)) {
  const route = express.Router();
  route.use(authenticate, requirePermission(permission));
  route.get("/", listCollection(collection));
  route.get("/:id", getRecord(collection));
  const writePermission = collection === "vendas" ? "vendas:write" : permission;
  const schemas = collectionSchemasByName[collection];
  route.post("/", requirePermission(writePermission), validate(schemas.create), createRecord(collection));
  route.put("/:id", requirePermission(writePermission), validate(schemas.replace), replaceRecord(collection));
  route.patch("/:id", requirePermission(writePermission), validate(schemas.update), updateRecord(collection));
  route.delete("/:id", requirePermission(writePermission), deleteRecord(collection));
  router.use(`/${collection}`, route);
}

module.exports = router;
