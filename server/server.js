// Dehli Meat House API - runs on port 4000
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json()); // lets Express read JSON from React

// GET all dishes
app.get("/api/menu", async (req, res) => {
  try {
    const [dishes] = await pool.query("SELECT * FROM dishes ORDER BY id");
    res.json(dishes);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Could not read the menu from the database" });
  }
});

// GET one dish
app.get("/api/menu/:id", async (req, res) => {
  try {
    const [dishes] = await pool.query("SELECT * FROM dishes WHERE id = ?", [
      req.params.id,
    ]);
    if (dishes.length === 0) {
      return res.status(404).json({ error: "No such dish" });
    }
    res.json(dishes[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Could not read the dish from the database" });
  }
});

// POST a new order
app.post("/api/orders", async (req, res) => {
  try {
    const { customerName, items } = req.body || {};
    const name = String(customerName || "").trim();

    if (!name || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Name and at least one dish are required" });
    }

    // take names and prices from MySQL, not from the browser
    const ids = items.map((item) => Number(item.id));
    const [dishes] = await pool.query(
      "SELECT id, name, price FROM dishes WHERE is_available = 1 AND id IN (?)",
      [ids]
    );
    if (dishes.length !== items.length) {
      return res.status(400).json({
        error: "A dish in your order just sold out. Refresh the menu and try again.",
      });
    }

    const total = dishes.reduce((sum, dish) => sum + dish.price, 0);

    // 1) save the order, MySQL gives back the new id
    const [result] = await pool.query(
      "INSERT INTO orders (customer_name, total) VALUES (?, ?)",
      [name, total]
    );
    const orderId = result.insertId;

    // 2) save every dish of that order
    for (const dish of dishes) {
      await pool.query(
        "INSERT INTO order_items (order_id, dish_id, dish_name, price) VALUES (?, ?, ?, ?)",
        [orderId, dish.id, dish.name, dish.price]
      );
    }

    res.status(201).json({ orderId: orderId, total: total });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Could not save the order" });
  }
});

app.listen(4000, () => {
  console.log("Dehli Meat House API running at http://localhost:4000/api/menu");
});

module.exports = app; // Vercel uses this
