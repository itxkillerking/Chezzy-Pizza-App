import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import './Hero.css';

// Hero section — the big eye-catching banner on the homepage
function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="hero-title">
          Fresh Pizza,<br />Delivered Hot 🔥
        </h1>
        <p className="hero-subtitle">
          Handcrafted with premium ingredients. Order your favorite pizza
          and get it delivered to your door in minutes.
        </p>
        <div className="hero-actions">
          <Link to="/menu">
            <Button size="lg">Order Now</Button>
          </Link>
          <Link to="/menu">
            <Button variant="outline" size="lg">View Menu</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
