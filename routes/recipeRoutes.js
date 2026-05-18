const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');

// Router maps the URL paths (endpoints) to our controller functions.

// 1. Create a Recipe (POST request to /recipes)
// This will trigger the createRecipe function in the controller
router.post('/', recipeController.createRecipe);

// 2. Get All Recipes (GET request to /recipes)
router.get('/', recipeController.getAllRecipes);

// 3. Get a single Recipe by ID (GET request to /recipes/:id)
// ":id" is a placeholder for the actual MongoDB ID
router.get('/:id', recipeController.getRecipeById);

// 4. Update a Recipe by ID (PATCH request to /recipes/:id)
router.patch('/:id', recipeController.updateRecipe);

// 5. Delete a Recipe by ID (DELETE request to /recipes/:id)
router.delete('/:id', recipeController.deleteRecipe);

// Export the router so we can register it in server.js
module.exports = router;
