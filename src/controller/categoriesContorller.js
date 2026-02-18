const Category = require("../models/category");

async function getCategories(req, res) {
  try {
    const category = await Category.getAllCategories();
    return res.status(200).json(category);
  } catch (error) {
    console.log(error);
  }
}

async function findCategory(req, res, id) {
  try {
    const category = await Category.getCategoryById(id);
    if (category) {
      return res.status(200).json(category);
    } else {
      return res
        .status(404)
        .json({ error: `Category with id: ${id} dose not exist!` });
    }
  } catch (error) {
    console.log(error);
  }
}

async function deleteCategory(req, res, id) {
  try {
    const category = await Category.getCategoryById(id);

    if (!category) {
      return res
        .status(404)
        .json({ error: `category with id: ${id} dose not exist!` });
    } else {
      await Category.remove(id);
      return res.status(200).json(category);
    }
  } catch (error) {
    console.log(error);
  }
}
module.exports = { getCategories, findCategory, deleteCategory };
