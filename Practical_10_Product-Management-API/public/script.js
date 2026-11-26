const productList = document.getElementById("productList");
const productForm = document.getElementById("productForm");
const message = document.getElementById("message");

// Fetch and display products
async function fetchProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products = await response.json();

        productList.replaceChildren();

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            const heading = document.createElement("h3");
            heading.textContent = product.name;

            const id = document.createElement("p");
            id.textContent = `ID: ${product.id}`;

            const price = document.createElement("p");
            price.textContent = `Price: ₹${product.price}`;

            const rating = document.createElement("p");
            rating.textContent = `Rating: ${product.rating}/5`;

            card.append(heading, id, price, rating);
            productList.appendChild(card);
        });

    } catch (error) {
        productList.textContent = "Error loading products.";
        console.error(error);
    }
}

// Add new product
productForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const price = Number(document.getElementById("price").value);
    const rating = Number(document.getElementById("rating").value);

    if (!name || price <= 0 || !Number.isFinite(price) ||
        rating < 0 || rating > 5 || !Number.isFinite(rating)) {
        message.textContent = "Please enter valid product details.";
        return;
    }

    try {
        const response = await fetch("/api/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                price,
                rating
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add product");
        }

        message.textContent = "Product added successfully!";

        productForm.reset();

        // Refresh product list
        fetchProducts();

    } catch (error) {
        message.textContent = error.message;
    }
});

// Initial loading
fetchProducts();