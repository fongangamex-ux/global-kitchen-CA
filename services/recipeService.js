const Recipe = require('../models/Recipe');

const recipeService = {
  createRecipe: async (recipeData) => {
    return await Recipe.create(recipeData);
  },

  getAllRecipes: async (category) => {
    const filter = category ? { category: category } : {};
    return await Recipe.find(filter);
  },

  getRecipeById: async (id) => {
    return await Recipe.findById(id);
  },

  updateRecipe: async (id, updateData) => {
    return await Recipe.findByIdAndUpdate(id, updateData, { 
      new: true,
      runValidators: true
    });
  },

  deleteRecipe: async (id) => {
    return await Recipe.findByIdAndDelete(id);
  }
};

module.exports = recipeService;
