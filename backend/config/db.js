import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "home",
  database: process.env.DB_NAME || "om_store",
});

db.connect(err => {
  if (err) console.error("DB connection failed:", err);
  else console.log("✅ MySQL Connected");
});

export default db;
