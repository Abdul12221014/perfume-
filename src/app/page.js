"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const { addToCart } = useCart();
  const observerRef = useRef(null);

  useEffect(() => {
    // Intersection Observer for Animations
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15,
    };

    const handleIntersect = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target); // Only animate once
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const fadeElements = document.querySelectorAll(".fade-in-up");

    fadeElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <header className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow fade-in-up">L&apos;Essence</span>
          <h1 className="fade-in-up delay-1">Identity, Distilled.</h1>
          <p className="fade-in-up delay-2">
            Scent that doesn&apos;t announce, but lingers. A private signature for the modern individual.
          </p>

          <Link href="#featured" className="btn btn-primary fade-in-up delay-3">
            Explore the Collection
          </Link>
        </div>
        <div className="hero-overlay"></div>
      </header>

      {/* Featured Collection */}
      <section id="featured" className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">The Collection</h2>
            <p className="section-subtitle">Presence, Bottled.</p>
          </div>

          <div className="product-grid">
            {/* Product Card 1 */}
            <article className="product-card">
              <div className="product-image-container">
                <Link href="/product/midnight-velvet">
                  <Image
                    src="/images/product_midnight_velvet_1769248531822.png"
                    alt="The Shadow Self"
                    fill
                    className="product-image-placeholder"
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </Link>
                <button
                  className="btn-quick-add"
                  onClick={() => addToCart({
                    _id: 'midnight-velvet',
                    name: 'The Shadow Self',
                    price: 240,
                    image: '/images/product_midnight_velvet_1769248531822.png'
                  })}
                >
                  Acquire
                </button>
              </div>
              <div className="product-info">
                <Link href="/product/midnight-velvet" className="block">
                  <h3 className="product-name">The Shadow Self</h3>
                  <p className="product-identity-sub">Midnight Velvet</p>
                </Link>
                <p className="product-story">
                  For the hours when the world goes quiet. A deep resonance of oud and amber that speaks to the silence of the night.
                </p>
                <p className="product-moment">
                  <em>Wear when you want to disappear in plain sight.</em>
                </p>
                <p className="product-notes">Oud &bull; Rose &bull; Amber</p>
                <span className="product-price">$240</span>
              </div>
            </article>

            {/* Product Card 2 */}
            <article className="product-card">
              <div className="product-image-container">
                <Link href="/product/solar-santal">
                  <Image
                    src="/images/product_solar_santal_1769248546320.png"
                    alt="The Sunlit Memory"
                    fill
                    className="product-image-placeholder"
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </Link>
                <button
                  className="btn-quick-add"
                  onClick={() => addToCart({
                    _id: 'solar-santal',
                    name: 'The Sunlit Memory',
                    price: 210,
                    image: '/images/product_solar_santal_1769248546320.png'
                  })}
                >
                  Acquire
                </button>
              </div>
              <div className="product-info">
                <Link href="/product/solar-santal" className="block">
                  <h3 className="product-name">The Sunlit Memory</h3>
                  <p className="product-identity-sub">Solar Santal</p>
                </Link>
                <p className="product-story">
                  Warmth that radiates from within. Creamy sandalwood meets the sharpness of bergamot. A reminder of late afternoons.
                </p>
                <p className="product-moment">
                  <em>For days that turn into nights.</em>
                </p>
                <p className="product-notes">Sandalwood &bull; Bergamot &bull; Fig</p>
                <span className="product-price">$210</span>
              </div>
            </article>

            {/* Product Card 3 */}
            <article className="product-card">
              <div className="product-image-container">
                <Link href="/product/oceanic-vert">
                  <Image
                    src="/images/product_oceanic_vert_1769248573867.png"
                    alt="Salt & Silence"
                    fill
                    className="product-image-placeholder"
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </Link>
                <button
                  className="btn-quick-add"
                  onClick={() => addToCart({
                    _id: 'oceanic-vert',
                    name: 'Salt & Silence',
                    price: 195,
                    image: '/images/product_oceanic_vert_1769248573867.png'
                  })}
                >
                  Acquire
                </button>
              </div>
              <div className="product-info">
                <Link href="/product/oceanic-vert" className="block">
                  <h3 className="product-name">Salt & Silence</h3>
                  <p className="product-identity-sub">Oceanic Vert</p>
                </Link>
                <p className="product-story">
                  The clarity of the horizon. Raw sea salt grounded by ancient moss. Cold, clean, and fiercely alive.
                </p>
                <p className="product-moment">
                  <em>Wear to clear your mind.</em>
                </p>
                <p className="product-notes">Sea Salt &bull; Sage &bull; Moss</p>
                <span className="product-price">$195</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Brand Story / Parallax */}
      <section id="story" className="section story-section">
        <div className="story-content">
          <h2>The Invisible Architecture</h2>
          <p>
            Scent is the only language that doesn&apos;t need translation. It bypasses logic, settling directly into memory. Our fragrances are designed to be part of you, not just an accessory. They are your second skin.
          </p>
          <span className="story-personal">Wear it for yourself.</span>
          <Link href="#" className="btn btn-outline">
            Read Our Journal
          </Link>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section testimonials-section">
        <div className="container text-center">
          <div className="testimonial-grid">
            <div className="testimonial-item">
              <p>&quot;It doesn&apos;t announce itself. It stays.&quot;</p>
            </div>
            <div className="testimonial-item">
              <p>&quot;Finally, a scent that understands silence.&quot;</p>
            </div>
            <div className="testimonial-item">
              <p>&quot;A perfume that feels like a memory I haven&apos;t had yet.&quot;</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
