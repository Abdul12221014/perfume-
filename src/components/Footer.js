import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-col">
                    <h4>L&apos;Essence</h4>
                    <p>Calm. Confident. Personal.</p>
                </div>
                <div className="footer-col">
                    <h4>Shop</h4>
                    <Link href="#">All Fragrances</Link>
                    <Link href="#">Best Sellers</Link>
                    <Link href="#">Gift Sets</Link>
                </div>
                <div className="footer-col">
                    <h4>Support</h4>
                    <Link href="#">Contact Us</Link>
                    <Link href="#">Shipping & Returns</Link>
                    <Link href="#">FAQ</Link>
                </div>
                <div className="footer-col">
                    <h4>Newsletter</h4>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Your email address" aria-label="Email Address" />
                        <button type="button" aria-label="Subscribe">→</button>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} L&apos;Essence. All rights reserved.</p>
                <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
                    <a href="/studio" target="_blank" rel="noopener noreferrer" style={{ opacity: 0.5, textDecoration: 'none', color: 'inherit' }}>Admin Login</a>
                </div>
            </div>
        </footer>
    );
}
