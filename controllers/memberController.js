const db = require("../config/db");

exports.listMembers = async (req, res, next) => {
  try {
    const [members] = await db.query(`
      SELECT members.*, trainers.first_name AS trainer_first_name, trainers.last_name AS trainer_last_name
      FROM members
      LEFT JOIN trainers ON members.trainer_id = trainers.trainer_id
      ORDER BY members.member_id DESC
    `);
    res.render("member-list", { title: "Members", members });
  } catch (err) {
    next(err);
  }
};

exports.showAddMember = async (req, res, next) => {
  try {
    const [trainers] = await db.query("SELECT * FROM trainers ORDER BY first_name");
    res.render("member-form", { title: "Add Member", member: null, trainers, action: "/members/add" });
  } catch (err) {
    next(err);
  }
};

exports.addMember = async (req, res, next) => {
  const { first_name, middle_name, last_name, phone_no, street, city, pin_code, trainer_id } = req.body;

  if (!first_name || !last_name || !phone_no || !street || !city || !pin_code) {
    req.session.error = "Please fill all required member fields.";
    return res.redirect("/members/add");
  }

  try {
    await db.query(
      `INSERT INTO members
       (first_name, middle_name, last_name, phone_no, street, city, pin_code, trainer_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [first_name, middle_name || null, last_name, phone_no, street, city, pin_code, trainer_id || null]
    );
    req.session.success = "Member added successfully.";
    res.redirect("/members");
  } catch (err) {
    next(err);
  }
};

exports.showEditMember = async (req, res, next) => {
  try {
    const [[member]] = await db.query("SELECT * FROM members WHERE member_id = ?", [req.params.id]);
    const [trainers] = await db.query("SELECT * FROM trainers ORDER BY first_name");

    if (!member) {
      req.session.error = "Member not found.";
      return res.redirect("/members");
    }

    res.render("member-form", {
      title: "Edit Member",
      member,
      trainers,
      action: `/members/edit/${req.params.id}`
    });
  } catch (err) {
    next(err);
  }
};

exports.updateMember = async (req, res, next) => {
  const { first_name, middle_name, last_name, phone_no, street, city, pin_code, trainer_id } = req.body;

  if (!first_name || !last_name || !phone_no || !street || !city || !pin_code) {
    req.session.error = "Please fill all required member fields.";
    return res.redirect(`/members/edit/${req.params.id}`);
  }

  try {
    await db.query(
      `UPDATE members
       SET first_name = ?, middle_name = ?, last_name = ?, phone_no = ?, street = ?, city = ?, pin_code = ?, trainer_id = ?
       WHERE member_id = ?`,
      [first_name, middle_name || null, last_name, phone_no, street, city, pin_code, trainer_id || null, req.params.id]
    );
    req.session.success = "Member updated successfully.";
    res.redirect("/members");
  } catch (err) {
    next(err);
  }
};

exports.deleteMember = async (req, res, next) => {
  try {
    await db.query("DELETE FROM members WHERE member_id = ?", [req.params.id]);
    req.session.success = "Member deleted successfully.";
    res.redirect("/members");
  } catch (err) {
    next(err);
  }
};
