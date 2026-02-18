const Product = require("../models/product");

async function getProducts(req, res) {
  try {
    const products = await Product.getAllProducts();
    return res.status(200).json(products);
  } catch (error) {
    console.log(error);
  }
}

async function findProduct(req, res, id) {
  try {
    const product = await Product.getProductById(id);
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

async function deleteProduct(req, res, id) {
  try {
    const product = await Product.getProductById(id);

    if (!product) {
      return res
        .status(404)
        .json({ error: `Product with id: ${id} dose not exist!` });
    } else {
      await Product.remove(id);
      return res.status(200).json(product);
    }
  } catch (error) {
    console.log(error);
  }
}

module.exports = { getProducts, findProduct, deleteProduct };
