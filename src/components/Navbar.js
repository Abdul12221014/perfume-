"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { toggleCart, cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="nav-container">
                <div className="nav-left">
                    <Link href="/#featured" className="nav-link">
                        Collections
                    </Link>
                    <Link href="/#story" className="nav-link">
                        Our Story
                    </Link>
                </div>

                <Link href="/" className="nav-logo">
                    L&apos;ESSENCE
                </Link>

                <div className="nav-right">
                    <button className="nav-icon" aria-label="Search" style={{ background: "none", border: "none", cursor: "pointer", color: "inherit" }}>
                        <i className="ph ph-magnifying-glass"></i>
                    </button>
                    <button
                        className="nav-icon"
                        aria-label="Shopping Bag"
                        onClick={toggleCart}
                        style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", position: "relative" }}
                    >
                        <i className="ph ph-shopping-bag"></i>
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-8px',
                                background: '#1a1a1a',
                                color: '#fff',
                                fontSize: '0.6rem',
                                borderRadius: '50%',
                                width: '15px',
                                height: '15px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '600'
                            }}>{cartCount}</span>
                        )}
                    </button>
                </div>
            </div>
        </nav>
    );
}
