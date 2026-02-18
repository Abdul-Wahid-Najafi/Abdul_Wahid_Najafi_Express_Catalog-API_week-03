const products = require("../../data/products.json");

function getAllProducts() {
  return new Promise((resolve) => {
    resolve(products);
  });
}

module.exports = { getAllProducts };
