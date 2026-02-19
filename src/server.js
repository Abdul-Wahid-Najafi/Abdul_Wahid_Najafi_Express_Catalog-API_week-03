const express = require("express");
const {
  getProducts,
  findProduct,
  deleteProduct,
  createProduct,
  updateProduct,
} = require("./controller/productsController");
const {
  getCategories,
  findCategory,
  deleteCategory,
  createCategory,
  updateCategory,
} = require("./controller/categoriesContorller");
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
  const id = req.params.id;
  findProduct(req, res, id);
});

app.post("/products", (req, res) => {
  createProduct(req, res);
});

app.put("/products/:id", (req, res) => {
  const id = req.params.id;
  updateProduct(req, res, id);
});

app.delete("/products/:id", (req, res) => {
  const id = req.params.id;
  deleteProduct(req, res, id);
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
  const id = req.params.id;
  findCategory(req, res, id);
});

app.post("/categories", (req, res) => {
  createCategory(req, res);
});

app.put("/categories/:id", (req, res) => {
  const id = req.params.id;
  updateCategory(req, res, id);
});

app.delete("/categories/:id", (req, res) => {
  const id = req.params.id;
  deleteCategory(req, res, id);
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
