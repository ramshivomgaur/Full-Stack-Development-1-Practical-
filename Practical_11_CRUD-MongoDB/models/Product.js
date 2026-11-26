const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
            maxlength: [100, "Product name cannot exceed 100 characters"]
        },
        price: {
            type: Number,
            required: [true, "Product price is required"],
            min: [0, "Price cannot be negative"]
        },
        rating: {
            type: Number,
            required: [true, "Product rating is required"],
            min: [0, "Rating cannot be below 0"],
            max: [5, "Rating cannot exceed 5"]
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
