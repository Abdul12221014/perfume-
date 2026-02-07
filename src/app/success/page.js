"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function SuccessPage() {
    const { clearCart } = useCart();

    useEffect(() => {
        clearCart();
    }, [clearCart]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f9f9f9]">
            <div className="text-center p-8 max-w-lg">
                <h1 className="text-4xl font-serif mb-4 text-[#1a1a1a]">Order Confirmed</h1>
                <p className="text-[#666] mb-8">
                    Thank you for choosing L&apos;Essence. Your signature scent is being prepared for you.
                </p>
                <p style={{ marginTop: '2rem' }}>
                    <Link href="/" className="btn btn-primary">Return to L&apos;Essence</Link>
                </p>
            </div>
        </div>
    );
}
