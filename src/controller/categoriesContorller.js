const Category = require("../models/category");

async function getCategories(req, res) {
  try {
    const category = await Category.getAllCategories();
    return res.status(200).json(category);
  } catch (error) {
    console.log(error);
  }
}

module.exports = { getCategories };
