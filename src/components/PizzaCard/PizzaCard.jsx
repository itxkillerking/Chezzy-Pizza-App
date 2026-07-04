import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../Button/Button';
import './PizzaCard.css';

function PizzaCard({ pizza }) {
  const { addToCart } = useCart();
  const { id, name, unitPrice, imageUrl, ingredients, soldOut } = pizza;

  // Add this pizza to cart
  function handleAddToCart(e) {
    e.preventDefault(); // prevent navigating to details page
    addToCart(pizza);
  }

  return (
    <Link to={`/pizza/${id}`} className="pizza-card">
      {/* Pizza image */}
      <div className="pizza-card-image">
        <img src={imageUrl} alt={name} />
        {soldOut && <span className="sold-out-badge">SOLD OUT</span>}
      </div>

      {/* Pizza info */}
      <div className="pizza-card-body">
        <h3 className="pizza-card-name">{name}</h3>
        <p className="pizza-card-ingredients">
          {ingredients.join(', ')}
        </p>

        <div className="pizza-card-footer">
          <span className={`pizza-card-price ${soldOut ? 'sold-out' : ''}`}>
            {formatPrice(unitPrice)}
          </span>

          {!soldOut && (
            <Button size="sm" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </Link>
  );
}

export default PizzaCard;
