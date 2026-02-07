"use client";

import { useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function ProductDetails({ product }) {
    const { addToCart } = useCart();

    // Default to first variant or fallback to main product info
    const initialVariant = product.variants && product.variants.length > 0
        ? product.variants[0]
        : null;

    const [selectedVariant, setSelectedVariant] = useState(initialVariant);

    const currentPrice = selectedVariant ? selectedVariant.price : product.price;
    const currentSize = selectedVariant ? selectedVariant.size : "Standard";

    const handleAddToCart = () => {
        const itemToAdd = {
            ...product,
            _id: selectedVariant ? `${product._id}-${selectedVariant.size}` : product._id, // Unique ID for variant
            price: currentPrice,
            name: `${product.name} (${currentSize})`,
            image: product.imageUrl || product.image,
        };
        addToCart(itemToAdd);
    };

    return (
        <div className="product-actions-wrapper">
            <span className="pdp-price text-2xl font-serif mb-4 block">${currentPrice}</span>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
                <div className="variant-selector mb-6">
                    <p className="text-sm uppercase tracking-wide text-gray-500 mb-2">Select Size</p>
                    <div className="flex gap-3">
                        {product.variants.map((v) => (
                            <button
                                key={v.size}
                                onClick={() => setSelectedVariant(v)}
                                className={`px-4 py-2 border text-sm transition-colors ${selectedVariant?.size === v.size
                                        ? 'border-black bg-black text-white'
                                        : 'border-gray-200 hover:border-black text-gray-700'
                                    }`}
                            >
                                {v.size}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <button
                onClick={handleAddToCart}
                className="btn btn-primary btn-block mb-4"
            >
                Add to Collection
            </button>
        </div>
    );
}
