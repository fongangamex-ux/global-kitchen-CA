const Recipe = require('../models/Recipe');

// The Service file is responsible for directly talking to the database.
// This keeps our controllers clean and easy to read.
const recipeService = {
  // 1. Create a new recipe
  createRecipe: async (recipeData) => {
    // Recipe.create is a built-in Mongoose method to insert data
    return await Recipe.create(recipeData);
  },

  // 2. Get all recipes (optionally filtered by category)
  getAllRecipes: async (category) => {
    // If a category is provided, create a filter object. Otherwise, search all.
    const filter = category ? { category: category } : {};
    return await Recipe.find(filter);
  },

  // 3. Get a single recipe by ID
  getRecipeById: async (id) => {
    // Recipe.findById looks up a single document by its unique MongoDB _id
    return await Recipe.findById(id);
  },

  // 4. Update a recipe by ID
  updateRecipe: async (id, updateData) => {
    // findByIdAndUpdate updates a document and returns the newly updated version
    return await Recipe.findByIdAndUpdate(id, updateData, { 
      new: true, // Returns the modified document rather than the original
      runValidators: true // Ensures the updates match our schema rules
    });
  },

  // 5. Delete a recipe by ID
  deleteRecipe: async (id) => {
    // findByIdAndDelete removes the document from MongoDB
    return await Recipe.findByIdAndDelete(id);
  }
};

module.exports = recipeService;
