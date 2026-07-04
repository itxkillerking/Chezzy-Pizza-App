import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem/CartItem';
import CartSummary from '../../components/CartSummary/CartSummary';
import Button from '../../components/Button/Button';
import { FiShoppingBag } from 'react-icons/fi';
import './Cart.css';

function Cart() {
  const { cartItems } = useCart();

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container cart-empty">
          <FiShoppingBag className="cart-empty-icon" />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any pizzas yet.</p>
          <Link to="/menu">
            <Button>Browse Menu</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">Your Cart</h1>

        <div className="cart-layout">
          {/* Cart items list */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem key={item.pizza.id} item={item} />
            ))}
          </div>

          {/* Cart summary sidebar */}
          <aside className="cart-sidebar">
            <CartSummary />
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Cart;
