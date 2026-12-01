const express = require("express");
const { authenticate, requireRole } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { purchaseSchema } = require("../validation/schemas");
const { createPurchase } = require("../controllers/comprasController");

const router = express.Router();

router.post("/", authenticate, requireRole("fisica"), validate(purchaseSchema), createPurchase);

module.exports = router;
