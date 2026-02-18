const products = require("../../data/products.json");

function getAllProducts() {
  return new Promise((resolve) => {
    resolve(products);
  });
}

function getProductById(id) {
  let product;

  products.forEach((pord) => {
    if (pord.id === id) {
      product = pord;
    }
  });

  return new Promise((resolve) => {
    resolve(product);
  });
}

module.exports = { getAllProducts, getProductById };
