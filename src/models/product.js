let products = require("../../data/products.json");
const { writeToFile } = require("../lib/writeToFile");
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

function remove(id) {
  return new Promise((resolve, reject) => {
    products = products.filter((p) => p.id !== id);
    writeToFile(products, "./data/products.json");
    resolve();
  });
}

module.exports = { getAllProducts, getProductById, remove };
