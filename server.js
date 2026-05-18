require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();

app.use(express.json());
connectDB();

app.get('/', (req, res) => {
  res.json({ message: "Welcome to The Global Kitchen Recipe API!" });
});

app.use('/api/recipes', recipeRoutes);

app.use((err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
