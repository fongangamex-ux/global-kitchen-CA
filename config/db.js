// Import mongoose to interact with MongoDB
const mongoose = require('mongoose');

// This function will connect our app to the MongoDB database
const connectDB = async () => {
  try {
    // We attempt to connect to MongoDB using the URI from our .env file
    // process.env.MONGO_URI comes from the .env file we configured
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    // If successful, log a friendly confirmation message
    console.log(`MongoDB Connected successfully to: ${conn.connection.host}`);
  } catch (error) {
    // If there is an error connecting, print the error and stop the server
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process with failure (1)
  }
};

// Export the function so it can be used in server.js
module.exports = connectDB;
