import express from "express";

const app = express();
app.use(express.json());

let products = [];
let idCounter = 1;

app.get("/products", (req, res) => res.json(products));

app.get("/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  res.json(product || null);
});

app.post("/products", (req, res) => {
  const newProduct = { id: idCounter++, ...req.body };
  products.push(newProduct);
  res.json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const idx = products.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  products[idx] = { id: products[idx].id, ...req.body };
  res.json(products[idx]);
});

app.delete("/products/:id", (req, res) => {
  products = products.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: "deleted", id: req.params.id });
});

app.listen(4001, () => console.log("REST API dummy running at http://localhost:4001"));
