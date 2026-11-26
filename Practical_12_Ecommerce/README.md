# ShopEase — E-commerce practical

A small full-stack shopping demo built with Express, EJS, and express-session. It includes a filterable product catalogue, session-backed cart, checkout with payment selection, order confirmation/history, and a seller studio to add and edit products.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app does not require a MongoDB connection: the starter Mongoose files were empty, so this practical uses sample products and in-memory data to make the complete flow easy to run locally. Products and orders reset when the server restarts. The checkout records a demo payment method; connect a payment provider and persistent database before using this as a real store.

Optional environment variables: `PORT` and `SESSION_SECRET`.

## Pages

- `/` — browse, search, filter, and add products
- `/cart` — adjust quantities and remove items
- `/checkout` — enter delivery details and select a payment method
- `/orders` — view successful demo orders
- `/seller` — add products and edit product details
