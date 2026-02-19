const products = require("../../data/products.json");

function findId() {
  //   const pors = JSON.stringify(products);
  let lastId = Number(products[products.length - 1]["id"].replace("p", ""));

  lastId++;
  return "p" + lastId;
}

module.exports = { findId };
