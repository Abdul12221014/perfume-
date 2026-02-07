import Image from "next/image";
import { notFound } from "next/navigation";
import { client } from "@/sanity/client";
import { products as mockProducts } from "@/lib/products";
import ProductDetails from "@/components/ProductDetails";

// Fetch product data from Sanity or Mock
async function getProduct(slug) {
    try {
        const query = `*[_type == "product" && slug.current == $slug][0]{
      name,
      "slug": slug.current,
      tagline,
      story,
      price,
      "imageUrl": image.asset->url,
      notes,
      top_notes,
      heart_notes,
      base_notes,
      variants,
      scarcity_text
    }`;
        const product = await client.fetch(query, { slug });
        if (product) return product;
    } catch (error) {
        console.warn("Sanity fetch failed or not configured, using mock data.", error);
    }

    // Fallback to mock data
    return mockProducts.find((p) => p.slug === slug) || null;
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        return {
            title: "Product Not Found | L'Essence",
        };
    }

    return {
        title: `${product.name} | L'Essence`,
        description: product.story,
    };
}

export default async function ProductPage({ params }) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    return (
        <>
            <div className="pdp-hero">
                <div className="container">
                    <div className="pdp-grid">
                        {/* Product Image */}
                        <div className="pdp-main-image-container">
                            <div style={{ position: "relative", width: "100%", height: "100%" }}>
                                <Image
                                    src={product.imageUrl || product.image || "/images/placeholder.png"}
                                    alt={product.name}
                                    fill
                                    style={{ objectFit: "cover" }}
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="pdp-details">
                            <h1 className="pdp-title">{product.name}</h1>
                            <h2 className="pdp-subtitle">{product.tagline}</h2>
                            <div className="pdp-description" style={{ marginBottom: "2rem", color: "#666" }}>
                                <p>{product.story}</p>
                            </div>

                            <ProductDetails product={product} />

                            <div className="pdp-actions">
                                <p className="scarcity-text mt-4">{product.scarcity_text}</p>
                            </div>

                            <div className="trust-icons">
                                <div className="trust-item">
                                    <i className="ph ph-plant"></i> Natural
                                </div>
                                <div className="trust-item">
                                    <i className="ph ph-hand-soap"></i> Hand-Blended
                                </div>
                                <div className="trust-item">
                                    <i className="ph ph-drop"></i> Extrait
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Identity Section */}
            <section className="section identity-section">
                <div className="container text-center">
                    <h2 className="section-title">The Identity</h2>
                    <div className="identity-content">
                        <p>&quot;We do not create perfumes. We distill identities. {product.name} is not an accessory; it is a second skin.&quot;</p>
                    </div>
                </div>
            </section>

            {/* Scent Notes */}
            <section className="section notes-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">Olfactory Structure</h2>
                        <p className="section-subtitle">The Composition</p>
                    </div>
                    <div className="notes-grid">
                        {/* Note: In real app, we might parse the 'notes' string or have structured data */}
                        <div className="note-col">
                            <h4>Top Notes</h4>
                            <p>{product.top_notes ? product.top_notes.join(', ') : (product.notes?.split('•')[1] || "Bergamot")}</p>
                        </div>
                        <div className="note-col">
                            <h4>Heart Notes</h4>
                            <p>{product.heart_notes ? product.heart_notes.join(', ') : (product.notes?.split('•')[0] || "Sandalwood")}</p>
                        </div>
                        <div className="note-col">
                            <h4>Base Notes</h4>
                            <p>{product.base_notes ? product.base_notes.join(', ') : (product.notes?.split('•')[2] || "Amber")}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Craft Section */}
            <section className="section craft-section">
                <div className="container text-center">
                    <div className="icon-lg">
                        <i className="ph ph-flask"></i>
                    </div>
                    <h2 className="section-title">The Craft</h2>
                    <p>
                        Macerated for 6 months in small batches. Sourced from Grasse, France. Bottled by hand in our private atelier.
                    </p>
                </div>
            </section>
        </>
    );
}
