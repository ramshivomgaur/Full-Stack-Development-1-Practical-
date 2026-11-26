# Product Studio — Express and MongoDB CRUD Practical

A product inventory application built with Express, Mongoose, and MongoDB. The browser interface lets you create, view, search, edit, and delete products. The REST API is available at `/api/products`.

## Requirements

- Node.js 18 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set the MongoDB connection string. For a local MongoDB installation, use:

   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/product_crud
   ```

   For Atlas, set `MONGO_URI` to the connection string from your cluster and replace its username, password, and database name as needed.

3. Start the application:

   ```bash
   npm start
   ```

   During development, use `npm run dev` to restart automatically when files change.

4. Open [http://localhost:5000](http://localhost:5000) in your browser. The server waits for a successful MongoDB connection before accepting requests.

## REST API

All request and response bodies use JSON. A product has a required `name`, non-negative `price`, and `rating` from 0 to 5.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/products` | Create a product |
| `GET` | `/api/products` | List all products |
| `GET` | `/api/products/:id` | Get one product |
| `PUT` | `/api/products/:id` | Replace/update a product |
| `PATCH` | `/api/products/:id` | Partially update a product |
| `DELETE` | `/api/products/:id` | Delete a product |

Example create request:

```json
{
  "name": "Everyday Ceramic Mug",
  "price": 499,
  "rating": 4.5
}
```

Products are stored in MongoDB in the `products` collection. Mongoose adds MongoDB document IDs and creation/update timestamps.
