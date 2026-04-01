const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL");
});

app.post("/save", (req, res) => {
  const { name } = req.body;
  const sql = "INSERT INTO users (name) VALUES (?)";

  db.query(sql, [name], (err) => {
    if (err) {
      console.error("Insert failed:", err);
      return res.status(500).json({ message: "Database insert failed" });
    }
    res.json({ message: `Saved ${name} successfully` });
  });
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});