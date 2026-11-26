const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Sample product data
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 55000,
        rating: 4.5
    },
    {
        id: 2,
        name: "Smartphone",
        price: 25000,
        rating: 4.2
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000,
        rating: 4.0
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 3500,
        rating: 4.3
    }
];

// GET API - Fetch all products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// POST API - Add new product
app.post("/api/products", (req, res) => {
    const { name, price, rating } = req.body;

    if (!name || price === undefined || rating === undefined) {
        return res.status(400).json({
            message: "All product fields are required"
        });
    }

    if (
        typeof name !== "string" ||
        !name.trim() ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isFinite(rating) ||
        rating < 0 ||
        rating > 5
    ) {
        return res.status(400).json({
            message: "Enter valid product details"
        });
    }

    const newProduct = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name: name.trim(),
        price,
        rating
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});