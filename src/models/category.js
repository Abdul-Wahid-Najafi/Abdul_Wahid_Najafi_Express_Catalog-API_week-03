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

function create(category) {
  return new Promise((resolve) => {
    categories.push(category);
    writeToFile(categories, "./data/categories.json");

    resolve(category);
  });
}

function update(id, category) {
  return new Promise((resolve) => {
    const index = categories.findIndex((c) => c.id == id);
    categories[index] = category;
    writeToFile(categories, "./data/categories.json");

    resolve(category);
  });
}

function search({ searchdata, limit, offset } = {}) {
  let result = [...categories];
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
  getAllCategories,
  getCategoryById,
  remove,
  create,
  update,
  search,
};
