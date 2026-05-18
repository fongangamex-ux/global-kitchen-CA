// Load environment variables from the .env file
require('dotenv').config();

// Import express (web framework) and the database connection function
const express = require('express');
const connectDB = require('./config/db');

// Import our recipe routes
const recipeRoutes = require('./routes/recipeRoutes');

// Initialize the Express application
const app = express();

// Middleware to parse incoming JSON requests (essential for POST/PUT requests)
app.use(express.json());

// Connect to MongoDB database
connectDB();

// A simple test route to verify the server is running when visited in a browser or tested
app.get('/', (req, res) => {
  res.json({ message: "Welcome to The Global Kitchen Recipe API! Server is up and running." });
});

// Register our recipe routes
// All routes inside recipeRoutes will now start with /api/recipes
app.use('/api/recipes', recipeRoutes);

// Define the port, default to 5000 if not specified in .env
const PORT = process.env.PORT || 5000;

// Start the server and listen on the port
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} in your browser or Postman to test!`);
});
