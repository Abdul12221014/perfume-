"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product, className = "btn btn-primary btn-block" }) {
    const { addToCart } = useCart();

    // Ensure product object has image property expected by Cart
    const handleAddToCart = () => {
        // If product is from Sanity (has imageUrl property from GROQ), map it to image
        const cartItem = {
            ...product,
            image: product.imageUrl || product.image, // Map backend fields to cart schema
            _id: product._id || product.slug // Ensure ID
        };
        addToCart(cartItem);
    };

    return (
        <button
            className={className}
            onClick={handleAddToCart}
        >
            Add to Collection
        </button>
    );
}
