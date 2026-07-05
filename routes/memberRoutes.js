const express = require("express");
const memberController = require("../controllers/memberController");

const router = express.Router();

router.get("/", memberController.listMembers);
router.get("/add", memberController.showAddMember);
router.post("/add", memberController.addMember);
router.get("/edit/:id", memberController.showEditMember);
router.post("/edit/:id", memberController.updateMember);
router.post("/delete/:id", memberController.deleteMember);

module.exports = router;
