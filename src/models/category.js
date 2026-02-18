const categories = require("../../data/categories.json");

function getAllCategories() {
  return new Promise((resolve) => {
    resolve(categories);
  });
}

function getCategoryById(id) {
  let category;

  categories.forEach((categ) => {
    if (categ.id === id) {
      category = categ;
    }
  });

  return new Promise((resolve) => {
    resolve(category);
  });
}

module.exports = { getAllCategories, getCategoryById };
