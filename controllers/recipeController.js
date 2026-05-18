const recipeService = require('../services/recipeService');

const recipeController = {
  createRecipe: async (req, res) => {
    try {
      const newRecipe = await recipeService.createRecipe(req.body);
      res.status(201).json({
        success: true,
        message: "Recipe created successfully!",
        data: newRecipe
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  getAllRecipes: async (req, res) => {
    try {
      const { category } = req.query;
      const recipes = await recipeService.getAllRecipes(category);
      res.status(200).json({
        success: true,
        count: recipes.length,
        data: recipes
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  getRecipeById: async (req, res) => {
    try {
      const recipe = await recipeService.getRecipeById(req.params.id);
      if (!recipe) {
        return res.status(404).json({
          success: false,
          message: "Recipe not found"
        });
      }
      res.status(200).json({
        success: true,
        data: recipe
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  updateRecipe: async (req, res) => {
    try {
      const updatedRecipe = await recipeService.updateRecipe(req.params.id, req.body);
      if (!updatedRecipe) {
        return res.status(404).json({
          success: false,
          message: "Recipe not found"
        });
      }
      res.status(200).json({
        success: true,
        message: "Recipe updated successfully!",
        data: updatedRecipe
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  deleteRecipe: async (req, res) => {
    try {
      const deletedRecipe = await recipeService.deleteRecipe(req.params.id);
      if (!deletedRecipe) {
        return res.status(404).json({
          success: false,
          message: "Recipe not found"
        });
      }
      res.status(200).json({
        success: true,
        message: "Recipe deleted successfully!"
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = recipeController;
