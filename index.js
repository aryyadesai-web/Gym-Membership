const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const session = require("express-session");
require("dotenv").config();

const db = require("./config/db");
const memberRoutes = require("./routes/memberRoutes");
const membershipRoutes = require("./routes/membershipRoutes");
const trainerRoutes = require("./routes/trainerRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "gym_management_secret",
    resave: false,
    saveUninitialized: false
  })
);

app.use((req, res, next) => {
  res.locals.success = req.session.success || null;
  res.locals.error = req.session.error || null;
  delete req.session.success;
  delete req.session.error;
  next();
});

app.get("/", async (req, res) => {
  try {
    const [[members]] = await db.query("SELECT COUNT(*) AS total FROM members");
    const [[trainers]] = await db.query("SELECT COUNT(*) AS total FROM trainers");
    const [[memberships]] = await db.query("SELECT COUNT(*) AS total FROM memberships");
    const [[payments]] = await db.query("SELECT COUNT(*) AS total FROM payments");

    res.render("dashboard", {
      title: "Dashboard",
      counts: {
        members: members.total,
        trainers: trainers.total,
        memberships: memberships.total,
        payments: payments.total
      }
    });
  } catch (err) {
    res.status(500).render("error", {
      title: "Database Error",
      message: "Unable to load dashboard."
    });
  }
});

app.use("/members", memberRoutes);
app.use("/memberships", membershipRoutes);
app.use("/trainers", trainerRoutes);
app.use("/payments", paymentRoutes);

app.use((req, res) => {
  res.status(404).render("error", {
    title: "Page Not Found",
    message: "The page you are looking for does not exist."
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", {
    title: "Server Error",
    message: "Something went wrong. Please try again."
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Gym Management System running at http://localhost:${PORT}`);
});
