import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* About section */}
        <div className="footer-section">
          <h4 className="footer-heading">🍕 Chezzy</h4>
          <p className="footer-text">
            Handcrafted pizzas made with fresh ingredients and lots of love.
            Order online and enjoy the cheesiest experience.
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="footer-section">
          <h4 className="footer-heading">Contact</h4>
          <p className="footer-text">123 Pizza Street, NY 10001</p>
          <p className="footer-text">+1 (555) 123-4567</p>
          <p className="footer-text">hello@chezzy.com</p>
        </div>

        {/* Social links */}
        <div className="footer-section">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebook size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} Chezzy Pizza Store. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
