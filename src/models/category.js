let categories = require("../../data/categories.json");
const { writeToFile } = require("../lib/writeToFile");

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

function remove(id) {
  return new Promise((resolve, reject) => {
    categories = categories.filter((p) => p.id !== id);
    writeToFile(categories, "./data/categories.json");
    resolve();
  });
}

module.exports = { getAllCategories, getCategoryById, remove };
