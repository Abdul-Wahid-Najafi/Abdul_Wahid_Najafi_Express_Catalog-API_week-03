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

function create(product) {
  return new Promise((resolve) => {
    products.push(product);
    writeToFile(products, "./data/products.json");

    resolve(product);
  });
}

function update(id, product) {
  return new Promise((resolve) => {
    const index = products.findIndex((p) => p.id == id);
    products[index] = product;
    writeToFile(products, "./data/products.json");

    resolve(product);
  });
}

function search({ searchdata, limit, offset } = {}) {
  let result = [...products];
  if (searchdata) {
    const term = searchdata.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(term));
  }
  const start = Number(offset) || 0;
  const end = limit ? start + Number(limit) : undefined;
  return new Promise((resolve) => {
    resolve(result.slice(start, end));
  });
}

module.exports = {
  getAllProducts,
  getProductById,
  remove,
  create,
  update,
  search,
};
