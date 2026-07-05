const db = require("../config/db");

exports.listMemberships = async (req, res, next) => {
  try {
    const [memberships] = await db.query(`
      SELECT memberships.*, members.first_name, members.last_name
      FROM memberships
      JOIN members ON memberships.member_id = members.member_id
      ORDER BY memberships.membership_id DESC
    `);
    res.render("membership-list", { title: "Memberships", memberships });
  } catch (err) {
    next(err);
  }
};

exports.showAddMembership = async (req, res, next) => {
  try {
    const [members] = await db.query("SELECT * FROM members ORDER BY first_name");
    res.render("membership-form", {
      title: "Add Membership",
      membership: null,
      members,
      action: "/memberships/add"
    });
  } catch (err) {
    next(err);
  }
};

exports.addMembership = async (req, res, next) => {
  const { plan_date, start_date, end_date, member_id } = req.body;

  if (!plan_date || !start_date || !end_date || !member_id) {
    req.session.error = "Please fill all membership fields.";
    return res.redirect("/memberships/add");
  }

  try {
    await db.query(
      "INSERT INTO memberships (plan_date, start_date, end_date, member_id) VALUES (?, ?, ?, ?)",
      [plan_date, start_date, end_date, member_id]
    );
    req.session.success = "Membership added successfully.";
    res.redirect("/memberships");
  } catch (err) {
    next(err);
  }
};

exports.showEditMembership = async (req, res, next) => {
  try {
    const [[membership]] = await db.query("SELECT * FROM memberships WHERE membership_id = ?", [req.params.id]);
    const [members] = await db.query("SELECT * FROM members ORDER BY first_name");

    if (!membership) {
      req.session.error = "Membership not found.";
      return res.redirect("/memberships");
    }

    res.render("membership-form", {
      title: "Edit Membership",
      membership,
      members,
      action: `/memberships/edit/${req.params.id}`
    });
  } catch (err) {
    next(err);
  }
};

exports.updateMembership = async (req, res, next) => {
  const { plan_date, start_date, end_date, member_id } = req.body;

  if (!plan_date || !start_date || !end_date || !member_id) {
    req.session.error = "Please fill all membership fields.";
    return res.redirect(`/memberships/edit/${req.params.id}`);
  }

  try {
    await db.query(
      "UPDATE memberships SET plan_date = ?, start_date = ?, end_date = ?, member_id = ? WHERE membership_id = ?",
      [plan_date, start_date, end_date, member_id, req.params.id]
    );
    req.session.success = "Membership updated successfully.";
    res.redirect("/memberships");
  } catch (err) {
    next(err);
  }
};

exports.deleteMembership = async (req, res, next) => {
  try {
    await db.query("DELETE FROM memberships WHERE membership_id = ?", [req.params.id]);
    req.session.success = "Membership deleted successfully.";
    res.redirect("/memberships");
  } catch (err) {
    next(err);
  }
};
