import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { fetchMenu } from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../../components/Button/Button';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import './PizzaDetails.css';

function PizzaDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [selectedPizza, setSelectedPizza] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // Fetch the pizza by id
  useEffect(() => {
    async function loadPizza() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await fetchMenu();
        const pizza = data.find((p) => p.id === Number(id));

        if (!pizza) {
          throw new Error('Pizza not found.');
        }

        setSelectedPizza(pizza);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadPizza();
  }, [id]);

  // Handle add to cart
  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addToCart(selectedPizza);
    }
    setAddedToCart(true);

    // Reset the "Added!" message after 2 seconds
    setTimeout(() => setAddedToCart(false), 2000);
  }

  if (isLoading) return <Loader message="Loading pizza details..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!selectedPizza) return null;

  const { name, unitPrice, imageUrl, ingredients, soldOut } = selectedPizza;

  return (
    <div className="pizza-details">
      <div className="container">
        {/* Back link */}
        <Link to="/menu" className="back-link">
          <FiArrowLeft /> Back to Menu
        </Link>

        <div className="details-layout">
          {/* Pizza image */}
          <div className="details-image">
            <img src={imageUrl} alt={name} />
          </div>

          {/* Pizza info */}
          <div className="details-info">
            <h1 className="details-name">{name}</h1>

            <div className="details-ingredients">
              <h4>Ingredients</h4>
              <ul>
                {ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="details-price">{formatPrice(unitPrice)}</p>

            {soldOut ? (
              <div className="details-sold-out">
                <p>This pizza is currently sold out.</p>
              </div>
            ) : (
              <div className="details-actions">
                {/* Quantity selector */}
                <div className="quantity-selector">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>
                    +
                  </button>
                </div>

                <Button onClick={handleAddToCart}>
                  {addedToCart ? '✓ Added!' : 'Add to Cart'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PizzaDetails;
