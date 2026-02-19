const Category = require("../models/category");
const { findId } = require("../lib/findId");
const { validateCategory } = require("../lib/validate");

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

async function createCategory(req, res) {
  try {
    const { name } = req.body;
    const id = findId("../../data/categories.json");
    const category = {
      id,
      name,
    };
    const errors = validateCategory(category);
    if (errors.length == 0) {
      const newCategory = await Category.create(category);
      res.status(201).json(newCategory);
    } else {
      res.status(422).json(errors);
    }
  } catch (error) {
    console.log(error);
  }
}

async function updateCategory(req, res, id) {
  const category = await Category.getCategoryById(id);
  try {
    if (!category) {
      res
        .status(404)
        .json({ error: `category with id: ${id} dose not exist!` });
    } else {
      const { name } = req.body;
      const categoryData = {
        id,
        name: name || category.name,
      };
      const errors = validateCategory(categoryData);

      if (errors.length == 0) {
        const updatedCategory = await Category.update(id, categoryData);
        res.status(200).json(updatedCategory);
      } else {
        res.status(422).json(errors);
      }
    }
  } catch (error) {
    console.log(error);
  }
}

async function searchCategory(req, res, searchdata, limit, offset) {
  const result = await Category.search({ searchdata, limit, offset });
  if (!result) {
    res.status(404).json({ error: "Category dose not exist" });
  } else {
    res.status(200).json(result);
  }
}
module.exports = {
  getCategories,
  findCategory,
  deleteCategory,
  createCategory,
  updateCategory,
  searchCategory,
};
