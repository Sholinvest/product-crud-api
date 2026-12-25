const express = require("express");
const app = express();

const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory storage
let products = [];
let nextId = 1;

// CREATE a product
app.post("/products", (req, res) => {
    const { name, price } = req.body;

    if (!name || price == null) {
        return res.status(400).json({
            message: "Name and price are required"
        });
    }

    const product = {
        id: nextId++,
        name,
        price
    };

    products.push(product);

    res.status(201).json(product);
});

// GET all products
app.get("/products", (req, res) => {
    res.status(200).json(products);
});

// GET a product by ID
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

// UPDATE a product
app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, price } = req.body;

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    if (!name || price == null) {
        return res.status(400).json({
            message: "Name and price are required"
        });
    }

    product.name = name;
    product.price = price;

    res.status(200).json(product);
});

// DELETE a product
app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(index, 1);

    res.status(200).json({
        message: "Product deleted successfully"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});