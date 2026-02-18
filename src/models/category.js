const products = require("../../data/categories.json");

function getAllCategories() {
  return new Promise((resolve) => {
    resolve(products);
  });
}

module.exports = { getAllCategories };
