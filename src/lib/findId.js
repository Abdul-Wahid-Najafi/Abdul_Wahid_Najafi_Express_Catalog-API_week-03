function findId(path) {
  //   const pors = JSON.stringify(products);
  const mydatas = require(path);
  let lastId = Number(products[products.length - 1]["id"].replace("p", ""));

  lastId++;
  return "p" + lastId;
}

module.exports = { findId };
