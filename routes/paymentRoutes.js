const express = require("express");
const paymentController = require("../controllers/paymentController");

const router = express.Router();

router.get("/", paymentController.listPayments);
router.get("/add", paymentController.showAddPayment);
router.post("/add", paymentController.addPayment);
router.get("/edit/:id", paymentController.showEditPayment);
router.post("/edit/:id", paymentController.updatePayment);
router.post("/delete/:id", paymentController.deletePayment);

module.exports = router;
