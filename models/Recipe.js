const mongoose = require('mongoose');

// Define the Recipe Schema
// A schema defines what a document (object) inside a collection will look like in MongoDB.
const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
    trim: true
  },
  ingredients: {
    type: [String], // This signifies an array of strings
    required: [true, 'Ingredients are required']
  },
  instructions: {
    type: String,
    required: [true, 'Cooking instructions are required']
  },
  cookingTime: {
    type: Number, // Cooking time in minutes
    required: [true, 'Cooking time is required'],
    min: [1, 'Cooking time must be a positive number']
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: {
      values: ['Easy', 'Medium', 'Hard'],
      message: 'Difficulty must be either Easy, Medium, or Hard'
    }
  },
  category: {
    type: String, // e.g., 'Dessert', 'Main Course', 'Breakfast'
    required: [true, 'Category is required']
  }
}, {
  // This automatically adds "createdAt" and "updatedAt" timestamps to our recipes
  timestamps: true 
});

// Export the Mongoose model so we can query our recipes database elsewhere
module.exports = mongoose.model('Recipe', recipeSchema);
