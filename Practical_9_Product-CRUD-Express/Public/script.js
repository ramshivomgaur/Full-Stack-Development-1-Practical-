
const API_URL = "/api/products";

const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const descriptionInput = document.getElementById("description");
const productIdInput = document.getElementById("productId");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// READ - Display all products
async function loadProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();

        productList.innerHTML = "";

        if (products.length === 0) {
            productList.innerHTML = "<p>No products available.</p>";
            return;
        }

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = `Price: ₹${product.price}`;

            const description = document.createElement("p");
            description.textContent = product.description;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";
            editButton.addEventListener("click", () => editProduct(product.id));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", () => deleteProduct(product.id));

            card.append(title, price, description, editButton, deleteButton);
            productList.appendChild(card);
        });

    } catch (error) {
        productList.textContent = "Unable to load products.";
        console.error(error);
    }
}

// CREATE and UPDATE
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = productIdInput.value;

    const product = {
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
        description: descriptionInput.value.trim()
    };

    if (!product.name || !product.description ||
        !Number.isFinite(product.price) || product.price <= 0) {
        alert("Please enter valid product details.");
        return;
    }

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation failed");
        }

        alert(result.message);
        resetForm();
        loadProducts();

    } catch (error) {
        alert(error.message);
    }
});

// Load product details for editing
async function editProduct(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Product not found");
        }

        const product = await response.json();

        productIdInput.value = product.id;
        nameInput.value = product.name;
        priceInput.value = product.price;
        descriptionInput.value = product.description;

        formTitle.textContent = "Update Product";
        submitBtn.textContent = "Update Product";
        cancelBtn.hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (error) {
        alert(error.message);
    }
}

// DELETE - Remove a product
async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        alert(result.message);
        loadProducts();

    } catch (error) {
        alert(error.message);
    }
}

// Reset form
function resetForm() {
    form.reset();
    productIdInput.value = "";

    formTitle.textContent = "Add New Product";
    submitBtn.textContent = "Add Product";
    cancelBtn.hidden = true;
}

// Initial loading
loadProducts();
