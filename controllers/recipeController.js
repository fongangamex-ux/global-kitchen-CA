const recipeService = require('../services/recipeService');

// The Controller acts as the middleman.
// It receives the request (req) from the router, calls the Service to do the DB work,
// and returns the response (res) back to the user.
const recipeController = {
  // 1. Create a Recipe
  createRecipe: async (req, res) => {
    try {
      // req.body contains the JSON data sent by the user (title, ingredients, etc.)
      const newRecipe = await recipeService.createRecipe(req.body);
      
      // status 201 means "Created successfully"
      res.status(201).json({
        success: true,
        message: "Recipe created successfully!",
        data: newRecipe
      });
    } catch (error) {
      // status 400 means "Bad Request" (e.g. missing required field)
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  // 2. Get All Recipes
  getAllRecipes: async (req, res) => {
    try {
      // Get category from query parameters, if it exists (e.g., /recipes?category=Dessert)
      const { category } = req.query;
      const recipes = await recipeService.getAllRecipes(category);
      
      // status 200 means "OK"
      res.status(200).json({
        success: true,
        count: recipes.length,
        data: recipes
      });
    } catch (error) {
      // status 500 means "Internal Server Error"
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // 3. Get Recipe By ID
  getRecipeById: async (req, res) => {
    try {
      // req.params.id extracts the ":id" variable from the URL route
      const recipe = await recipeService.getRecipeById(req.params.id);
      
      // If no recipe was found with that ID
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
        message: "Invalid Recipe ID format or error: " + error.message
      });
    }
  },

  // 4. Update Recipe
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

  // 5. Delete Recipe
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
