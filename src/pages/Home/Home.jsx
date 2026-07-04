import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import PizzaCard from '../../components/PizzaCard/PizzaCard';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import Button from '../../components/Button/Button';
import usePizzas from '../../hooks/usePizzas';
import './Home.css';

function Home() {
  const { pizzaList, isLoading, error, refetch } = usePizzas();

  // Show first 6 pizzas as featured
  const featuredPizzas = pizzaList.slice(0, 6);

  return (
    <div className="home">
      <Hero />

      {/* Featured pizzas section */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">People's Favorites</h2>
          <p className="section-subtitle">
            The pizzas our customers order the most. Give them a try.
          </p>

          {isLoading && <Loader message="Loading fresh pizzas..." />}
          {error && <ErrorMessage message={error} onRetry={refetch} />}

          {!isLoading && !error && (
            <>
              <div className="pizza-grid">
                {featuredPizzas.map((pizza) => (
                  <PizzaCard key={pizza.id} pizza={pizza} />
                ))}
              </div>

              <div className="featured-cta">
                <Link to="/menu">
                  <Button variant="outline" size="lg">
                    View Full Menu →
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
