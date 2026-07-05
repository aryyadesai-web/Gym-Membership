const db = require("../config/db");

exports.listTrainers = async (req, res, next) => {
  try {
    const [trainers] = await db.query("SELECT * FROM trainers ORDER BY trainer_id DESC");
    res.render("trainer-list", { title: "Trainers", trainers });
  } catch (err) {
    next(err);
  }
};

exports.showAddTrainer = (req, res) => {
  res.render("trainer-form", { title: "Add Trainer", trainer: null, action: "/trainers/add" });
};

exports.addTrainer = async (req, res, next) => {
  const { first_name, middle_name, last_name, phone_no, specialization } = req.body;

  if (!first_name || !last_name || !phone_no || !specialization) {
    req.session.error = "Please fill all required trainer fields.";
    return res.redirect("/trainers/add");
  }

  try {
    await db.query(
      "INSERT INTO trainers (first_name, middle_name, last_name, phone_no, specialization) VALUES (?, ?, ?, ?, ?)",
      [first_name, middle_name || null, last_name, phone_no, specialization]
    );
    req.session.success = "Trainer added successfully.";
    res.redirect("/trainers");
  } catch (err) {
    next(err);
  }
};

exports.showEditTrainer = async (req, res, next) => {
  try {
    const [[trainer]] = await db.query("SELECT * FROM trainers WHERE trainer_id = ?", [req.params.id]);

    if (!trainer) {
      req.session.error = "Trainer not found.";
      return res.redirect("/trainers");
    }

    res.render("trainer-form", {
      title: "Edit Trainer",
      trainer,
      action: `/trainers/edit/${req.params.id}`
    });
  } catch (err) {
    next(err);
  }
};

exports.updateTrainer = async (req, res, next) => {
  const { first_name, middle_name, last_name, phone_no, specialization } = req.body;

  if (!first_name || !last_name || !phone_no || !specialization) {
    req.session.error = "Please fill all required trainer fields.";
    return res.redirect(`/trainers/edit/${req.params.id}`);
  }

  try {
    await db.query(
      `UPDATE trainers
       SET first_name = ?, middle_name = ?, last_name = ?, phone_no = ?, specialization = ?
       WHERE trainer_id = ?`,
      [first_name, middle_name || null, last_name, phone_no, specialization, req.params.id]
    );
    req.session.success = "Trainer updated successfully.";
    res.redirect("/trainers");
  } catch (err) {
    next(err);
  }
};

exports.deleteTrainer = async (req, res, next) => {
  try {
    await db.query("DELETE FROM trainers WHERE trainer_id = ?", [req.params.id]);
    req.session.success = "Trainer deleted successfully.";
    res.redirect("/trainers");
  } catch (err) {
    next(err);
  }
};
