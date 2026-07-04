import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../Button/Button';
import './CartSummary.css';

// Cart summary — shows totals and action buttons
function CartSummary() {
  const { totalItems, totalPrice, clearCart } = useCart();

  return (
    <div className="cart-summary">
      <div className="cart-summary-row">
        <span>Total Items</span>
        <span className="cart-summary-value">{totalItems}</span>
      </div>

      <div className="cart-summary-row cart-summary-total">
        <span>Total Price</span>
        <span className="cart-summary-value">{formatPrice(totalPrice)}</span>
      </div>

      <div className="cart-summary-actions">
        <Link to="/checkout">
          <Button size="lg">Proceed to Checkout</Button>
        </Link>
        <Button variant="danger" size="sm" onClick={clearCart}>
          Clear Cart
        </Button>
      </div>
    </div>
  );
}

export default CartSummary;
