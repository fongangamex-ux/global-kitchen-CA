# The Global Kitchen API

## Tech Stack
- Node.js
- Express.js
- MongoDB
- dotenv

## Features
- Create recipes
- View all recipes
- Update recipes
- Delete recipes
- Filter recipes by category

## Installation & Setup

1. Clone repository
```bash
git clone https://github.com/fongangamex-ux/global-kitchen-CA.git
```

2. Install dependencies
```bash
npm install
```

3. Create .env file in root directory
```env
PORT=5000
MONGO_URI=mongodb+srv://fongangamex_db_user:y14DF7700SM@cluster0.z9uqpyk.mongodb.net/global_kitchen_db?retryWrites=true&w=majority
```

4. Start server
```bash
npm start
```

Server runs at `http://localhost:5000`

## API Endpoints
- GET /api/recipes - Get all recipes
- POST /api/recipes - Create recipe
- GET /api/recipes/:id - Get single recipe
- PATCH /api/recipes/:id - Update recipe
- DELETE /api/recipes/:id - Delete recipe

## Recipe Fields
- title (String, required)
- ingredients (Array, required)
- instructions (String, required)
- cookingTime (Number, required)
- difficulty (String, required - Easy/Medium/Hard)
- category (String, required)