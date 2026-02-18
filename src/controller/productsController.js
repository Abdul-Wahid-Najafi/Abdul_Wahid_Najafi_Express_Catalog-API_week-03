const Proudct = require("../models/product");

async function getProducts(req, res) {
  try {
    const products = await Proudct.getAllProducts();
    return res.status(200).json(products);
  } catch (error) {
    console.log(error);
  }
}

module.exports = { getProducts };
