const express = require("express");
const { getProducts } = require("./controller/productsController");
const { getCategories } = require("./controller/categoriesContorller");
const app = express();
app.use(express.json());

const PORT = 3000;

app.get("/health", (req, res) => {
  return res.json({ status: "ok" });
});
//////////////////////////////////////////////////////////////
//products routes

app.get("/products", (req, res) => {
  const { search, limit, offset } = req.query;
  if (search || limit || offset) {
    return res.json({
      route: `get a products by id: search=${search}, limit=${limit}, offset=${offset}`,
    });
  }
  getProducts(req, res);
});

app.get("/products/:id", (req, res) => {
  const product = req.params.id;
  return res.json({ route: `get a product by id: ${product}` });
});

app.post("/products", (req, res) => {
  return res.status(200).json({ route: "create new product" });
});

app.put("/products/:id", (req, res) => {
  const product = req.params.id;
  return res.json({ route: `update a product by id: ${product}` });
});

app.delete("/products/:id", (req, res) => {
  const product = req.params.id;
  return res.json({ route: `delete a product by id: ${product}` });
});

//////////////////////////////////////////////////////////////
//products routes

app.get("/categories", (req, res) => {
  const { search, limit, offset } = req.query;
  if (search || limit || offset) {
    return res.json({
      route: `serching over categories: search=${search}, limit=${limit}, offset=${offset}`,
    });
  }
  getCategories(req, res);
});

app.get("/categories/:id", (req, res) => {
  const product = req.params.id;
  return res.json({ route: `get a category by id: ${product}` });
});

app.post("/categories", (req, res) => {
  return res.status(200).json({ route: "create new category" });
});

app.put("/categories/:id", (req, res) => {
  const product = req.params.id;
  return res.json({ route: `update a category by id: ${product}` });
});

app.delete("/categories/:id", (req, res) => {
  const product = req.params.id;
  return res.json({ route: `delete a category by id: ${product}` });
});

//////////////////////////////////////////////////////////////
//root route

app.use((req, res) => {
  res.status(404).json({ error: "page not found!!!" });
});

//////////////////////////////////////////////////////////////
//listennig to server

app.listen(PORT, () => {
  console.log(`server is running on port: ${PORT}`);
});
