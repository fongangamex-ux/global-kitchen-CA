const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
    trim: true
  },
  ingredients: {
    type: [String],
    required: [true, 'Ingredients are required']
  },
  instructions: {
    type: String,
    required: [true, 'Cooking instructions are required']
  },
  cookingTime: {
    type: Number,
    required: [true, 'Cooking time is required'],
    min: [1, 'Cooking time must be positive']
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: {
      values: ['Easy', 'Medium', 'Hard'],
      message: 'Difficulty must be Easy, Medium, or Hard'
    }
  },
  category: {
    type: String,
    required: [true, 'Category is required']
  }
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);
