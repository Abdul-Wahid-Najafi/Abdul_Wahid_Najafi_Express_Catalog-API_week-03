function findId(key) {
  if (key === "product") {
    const products = require("../../data/products.json");
    let lastId = Number(products[products.length - 1]["id"].replace("p", ""));

    lastId++;
    return "p" + lastId;
  } else {
    const categories = require("../../data/categories.json");
    let lastId = Number(
      categories[categories.length - 1]["id"].replace("c", ""),
    );

    lastId++;
    return "c" + lastId;
  }
}

module.exports = { findId };
