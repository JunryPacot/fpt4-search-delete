import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "school_pacot"
});

db.connect(err => {
  if (err) {
    console.log(" connection failed:", err);
  } else {
    console.log("Connected!");
  }
});

app.get("/students", (req, res) => {
  const search = req.query.search || "";
  const query = `
    SELECT * FROM students 
    WHERE name LIKE ? OR course LIKE ? OR id LIKE ?
  `;
  db.query(query, [`%${search}%`, `%${search}%`, `%${search}%`], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});


app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Record deleted successfully!" });
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
