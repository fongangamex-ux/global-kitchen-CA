# The Global Kitchen Recipe API

A RESTful API for managing recipes with category filtering, built with Node.js, Express.js, and MongoDB.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB running locally or connection URI ready

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/global_kitchen_db
   ```

3. Run the server:
   ```bash
   npm start
   ```

Server will be available at `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api/recipes
```

### 1. Create a Recipe
**POST** `/api/recipes`

Request body:
```json
{
  "title": "Pasta Carbonara",
  "ingredients": ["eggs", "bacon", "pasta", "parmesan"],
  "instructions": "Cook pasta, fry bacon, mix with eggs and cheese",
  "cookingTime": 20,
  "difficulty": "Medium",
  "category": "Main Course"
}
```

Response (201 Created):
```json
{
  "success": true,
  "message": "Recipe created successfully!",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Pasta Carbonara",
    "ingredients": ["eggs", "bacon", "pasta", "parmesan"],
    "instructions": "Cook pasta, fry bacon, mix with eggs and cheese",
    "cookingTime": 20,
    "difficulty": "Medium",
    "category": "Main Course",
    "createdAt": "2026-05-18T10:00:00.000Z",
    "updatedAt": "2026-05-18T10:00:00.000Z"
  }
}
```

### 2. Get All Recipes
**GET** `/api/recipes`

Optional query parameter:
```
GET /api/recipes?category=Dessert
```

Response (200 OK):
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Pasta Carbonara",
      "ingredients": ["eggs", "bacon", "pasta", "parmesan"],
      "instructions": "Cook pasta, fry bacon, mix with eggs and cheese",
      "cookingTime": 20,
      "difficulty": "Medium",
      "category": "Main Course",
      "createdAt": "2026-05-18T10:00:00.000Z",
      "updatedAt": "2026-05-18T10:00:00.000Z"
    }
  ]
}
```

### 3. Get Single Recipe
**GET** `/api/recipes/:id`

Response (200 OK):
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Pasta Carbonara",
    "ingredients": ["eggs", "bacon", "pasta", "parmesan"],
    "instructions": "Cook pasta, fry bacon, mix with eggs and cheese",
    "cookingTime": 20,
    "difficulty": "Medium",
    "category": "Main Course",
    "createdAt": "2026-05-18T10:00:00.000Z",
    "updatedAt": "2026-05-18T10:00:00.000Z"
  }
}
```

### 4. Update Recipe
**PATCH** `/api/recipes/:id`

Request body (partial update):
```json
{
  "cookingTime": 25,
  "difficulty": "Hard"
}
```

Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe updated successfully!",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Pasta Carbonara",
    "ingredients": ["eggs", "bacon", "pasta", "parmesan"],
    "instructions": "Cook pasta, fry bacon, mix with eggs and cheese",
    "cookingTime": 25,
    "difficulty": "Hard",
    "category": "Main Course",
    "createdAt": "2026-05-18T10:00:00.000Z",
    "updatedAt": "2026-05-18T10:00:00.000Z"
  }
}
```

### 5. Delete Recipe
**DELETE** `/api/recipes/:id`

Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe deleted successfully!"
}
```

## Recipe Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | String | Yes | Recipe name |
| ingredients | Array | Yes | List of ingredients |
| instructions | String | Yes | Cooking instructions |
| cookingTime | Number | Yes | Time in minutes (min: 1) |
| difficulty | String | Yes | Easy, Medium, or Hard |
| category | String | Yes | Recipe category (e.g., Main Course, Dessert) |

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Recipe title is required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Recipe not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

## Architecture

- **Routes** - Defines API endpoints
- **Controllers** - Handles requests and responses
- **Services** - Business logic and database operations
- **Models** - MongoDB schema definitions
- **Config** - Database connection

## Testing

Use Postman or cURL to test endpoints:

```bash
curl -X GET http://localhost:5000/api/recipes
curl -X POST http://localhost:5000/api/recipes \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","ingredients":["a"],"instructions":"test","cookingTime":10,"difficulty":"Easy","category":"Test"}'
```

## License

ISC