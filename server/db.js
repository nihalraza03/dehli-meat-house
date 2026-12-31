// MySQL connection
// On the laptop: no settings needed, these are the XAMPP defaults.
// On Vercel: the values come from Environment Variables.
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "foodhub",
  // the online database only accepts secure connections
  ssl: process.env.DB_SSL === "true" ? { minVersion: "TLSv1.2", rejectUnauthorized: true } : undefined,
});

module.exports = pool;
