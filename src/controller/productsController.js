const Proudct = require("../models/product");

async function getProducts(req, res) {
  try {
    const products = await Proudct.getAllProducts();
    return res.status(200).json(products);
  } catch (error) {
    console.log(error);
  }
}

async function findProduct(req, res, id) {
  try {
    const product = await Proudct.getProductById(id);
    if (product) {
      return res.status(200).json(product);
    } else {
      return res
        .status(404)
        .json({ error: `Product with id: ${id} dose not exist!` });
    }
  } catch (error) {
    console.log(error);
  }
}

module.exports = { getProducts, findProduct };
