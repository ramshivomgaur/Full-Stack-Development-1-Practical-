const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Temporary product data
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 55000,
        description: "HP Laptop with 8GB RAM"
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000,
        description: "Samsung Android Smartphone"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500,
        description: "Wireless Bluetooth Headphones"
    }
];

let nextId = 4;

// 1. GET - Get all products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// 2. GET - Get a single product
app.get("/api/products/:id", (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

// 3. POST - Add a new product
app.post("/api/products", (req, res) => {
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description ||
        Number(price) <= 0 || !Number.isFinite(Number(price))) {
        return res.status(400).json({
            message: "Please provide valid product details"
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price: Number(price),
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// 4. PUT - Update an existing product
app.put("/api/products/:id", (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (!name || price === undefined || !description ||
        Number(price) <= 0 || !Number.isFinite(Number(price))) {
        return res.status(400).json({
            message: "Please provide valid product details"
        });
    }

    product.name = name;
    product.price = Number(price);
    product.description = description;

    res.json({
        message: "Product updated successfully",
        product
    });
});

// 5. DELETE - Delete a product
app.delete("/api/products/:id", (req, res) => {
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(index, 1);

    res.json({
        message: "Product deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});