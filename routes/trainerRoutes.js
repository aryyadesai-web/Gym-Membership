const express = require("express");
const trainerController = require("../controllers/trainerController");

const router = express.Router();

router.get("/", trainerController.listTrainers);
router.get("/add", trainerController.showAddTrainer);
router.post("/add", trainerController.addTrainer);
router.get("/edit/:id", trainerController.showEditTrainer);
router.post("/edit/:id", trainerController.updateTrainer);
router.post("/delete/:id", trainerController.deleteTrainer);

module.exports = router;
