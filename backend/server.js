// backend/server.js
import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Ürünleri oku
app.get("/api/products", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data/products.json", "utf8"));
  res.json(data);
});

// Ürün ekle
app.post("/api/products", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data/products.json", "utf8"));
  const newProduct = { id: Date.now(), ...req.body };
  data.push(newProduct);
  fs.writeFileSync("./data/products.json", JSON.stringify(data, null, 2));
  res.json({ message: "Ürün eklendi", product: newProduct });
});

// Ürün sil
app.delete("/api/products/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync("./data/products.json", "utf8"));
  data = data.filter(p => p.id !== Number(req.params.id));
  fs.writeFileSync("./data/products.json", JSON.stringify(data, null, 2));
  res.json({ message: "Ürün silindi" });
});

app.listen(4000, () => console.log("🚀 Backend 4000 portunda çalışıyor"));
