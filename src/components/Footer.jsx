import './Footer.css';
import { Droplets } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Droplets size={24} color="var(--color-primary)" />
            <span className="title-sm" style={{ color: 'var(--color-primary-container)' }}>SHI Cleaning</span>
          </div>
          <p className="body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Premium, eco-conscious cleaning supplies for professionals. Safe & Sparkling.
          </p>
        </div>
        <div className="footer-links">
          <h4 className="label-caps">Products</h4>
          <ul>
            <li><a href="/catalog">Industrial</a></li>
            <li><a href="/catalog">Commercial</a></li>
            <li><a href="/catalog">Eco-Friendly</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4 className="label-caps">Company</h4>
          <ul>
            <li><a href="/">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/">Sustainability</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p className="body-sm">&copy; {new Date().getFullYear()} SHI Cleaning. All rights reserved.</p>
      </div>
    </footer>
  );
}
