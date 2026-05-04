import { Link } from 'react-router-dom';
import { Droplets, Menu } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="brand">
          <Droplets size={28} color="var(--color-primary)" />
          <span className="brand-text">SHI Cleaning</span>
        </Link>
        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/catalog" className="nav-link">Products</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/contact" className="btn btn-primary">Request Quote</Link>
        </nav>
        <button className="mobile-menu">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}
