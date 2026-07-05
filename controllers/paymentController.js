const db = require("../config/db");

exports.listPayments = async (req, res, next) => {
  try {
    const [payments] = await db.query(`
      SELECT payments.*, members.first_name, members.last_name
      FROM payments
      JOIN members ON payments.member_id = members.member_id
      ORDER BY payments.payment_id DESC
    `);
    res.render("payment-list", { title: "Payments", payments });
  } catch (err) {
    next(err);
  }
};

exports.showAddPayment = async (req, res, next) => {
  try {
    const [members] = await db.query("SELECT * FROM members ORDER BY first_name");
    res.render("payment-form", { title: "Add Payment", payment: null, members, action: "/payments/add" });
  } catch (err) {
    next(err);
  }
};

exports.addPayment = async (req, res, next) => {
  const { amount, pay_date, pay_method, member_id } = req.body;

  if (!amount || !pay_date || !pay_method || !member_id) {
    req.session.error = "Please fill all payment fields.";
    return res.redirect("/payments/add");
  }

  try {
    await db.query(
      "INSERT INTO payments (amount, pay_date, pay_method, member_id) VALUES (?, ?, ?, ?)",
      [amount, pay_date, pay_method, member_id]
    );
    req.session.success = "Payment added successfully.";
    res.redirect("/payments");
  } catch (err) {
    next(err);
  }
};

exports.showEditPayment = async (req, res, next) => {
  try {
    const [[payment]] = await db.query("SELECT * FROM payments WHERE payment_id = ?", [req.params.id]);
    const [members] = await db.query("SELECT * FROM members ORDER BY first_name");

    if (!payment) {
      req.session.error = "Payment not found.";
      return res.redirect("/payments");
    }

    res.render("payment-form", {
      title: "Edit Payment",
      payment,
      members,
      action: `/payments/edit/${req.params.id}`
    });
  } catch (err) {
    next(err);
  }
};

exports.updatePayment = async (req, res, next) => {
  const { amount, pay_date, pay_method, member_id } = req.body;

  if (!amount || !pay_date || !pay_method || !member_id) {
    req.session.error = "Please fill all payment fields.";
    return res.redirect(`/payments/edit/${req.params.id}`);
  }

  try {
    await db.query(
      "UPDATE payments SET amount = ?, pay_date = ?, pay_method = ?, member_id = ? WHERE payment_id = ?",
      [amount, pay_date, pay_method, member_id, req.params.id]
    );
    req.session.success = "Payment updated successfully.";
    res.redirect("/payments");
  } catch (err) {
    next(err);
  }
};

exports.deletePayment = async (req, res, next) => {
  try {
    await db.query("DELETE FROM payments WHERE payment_id = ?", [req.params.id]);
    req.session.success = "Payment deleted successfully.";
    res.redirect("/payments");
  } catch (err) {
    next(err);
  }
};
