"use client";

import React from 'react';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import { urlFor } from '../sanity/client';

export default function Cart() {
    const { cartOpen, toggleCart, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

    const [isLoading, setIsLoading] = React.useState(false);

    const handleCheckout = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ cartItems }),
            });

            const data = await res.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                console.error("Checkout failed", data);
                setIsLoading(false);
            }
        } catch (error) {
            console.error("Checkout error", error);
            setIsLoading(false);
        }
    };

    if (!cartOpen) return null; // Or keep mounted and use CSS visibility for transitions

    return (
        <>
            {/* Overlay Backdrop */}
            <div
                className={`cart-overlay ${cartOpen ? 'open' : ''}`}
                onClick={toggleCart}
            />

            {/* Sidebar Panel */}
            <aside className={`cart-sidebar ${cartOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2 className="cart-title">Your Collection</h2>
                    <button onClick={toggleCart} className="close-btn" aria-label="Close cart">
                        &times;
                    </button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="empty-cart">
                        <p>Your collection is empty.</p>
                        <button onClick={toggleCart} style={{ marginTop: '1rem', textDecoration: 'underline' }}>
                            Explore Fragrances
                        </button>
                    </div>
                ) : (
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item._id} className="cart-item">
                                <div className="cart-item-image">
                                    {item.image ? (
                                        <Image
                                            src={typeof item.image === 'string' ? item.image : urlFor(item.image).width(160).url()}
                                            alt={item.name}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', background: '#eee' }}></div>
                                    )}
                                </div>

                                <div className="cart-item-details">
                                    <div>
                                        <h3 className="cart-item-name">{item.name}</h3>
                                        <p className="cart-item-price">${item.price}</p>
                                    </div>

                                    <div className="cart-controls">
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <button
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                            >-</button>
                                            <span className="qty-display">{item.quantity}</span>
                                            <button
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                            >+</button>
                                        </div>
                                        <button
                                            className="remove-btn"
                                            onClick={() => removeFromCart(item._id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="subtotal">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <button
                            className="checkout-btn"
                            onClick={handleCheckout}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Processing...' : 'Proceed to Acquire'}
                        </button>
                    </div>
                )}
            </aside>
        </>
    );
}
