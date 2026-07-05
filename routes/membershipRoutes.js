const express = require("express");
const membershipController = require("../controllers/membershipController");

const router = express.Router();

router.get("/", membershipController.listMemberships);
router.get("/add", membershipController.showAddMembership);
router.post("/add", membershipController.addMembership);
router.get("/edit/:id", membershipController.showEditMembership);
router.post("/edit/:id", membershipController.updateMembership);
router.post("/delete/:id", membershipController.deleteMembership);

module.exports = router;
