import { FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import './CartItem.css';

// Single item row in the cart
function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { pizza, quantity } = item;
  const lineTotal = pizza.unitPrice * quantity;

  return (
    <div className="cart-item">
      {/* Pizza thumbnail */}
      <img
        src={pizza.imageUrl}
        alt={pizza.name}
        className="cart-item-image"
      />

      {/* Info */}
      <div className="cart-item-info">
        <h4 className="cart-item-name">{pizza.name}</h4>
        <p className="cart-item-price">{formatPrice(pizza.unitPrice)} each</p>
      </div>

      {/* Quantity controls */}
      <div className="cart-item-quantity">
        <button onClick={() => updateQuantity(pizza.id, quantity - 1)}>−</button>
        <span>{quantity}</span>
        <button onClick={() => updateQuantity(pizza.id, quantity + 1)}>+</button>
      </div>

      {/* Line total */}
      <p className="cart-item-total">{formatPrice(lineTotal)}</p>

      {/* Remove button */}
      <button
        className="cart-item-remove"
        onClick={() => removeFromCart(pizza.id)}
        aria-label="Remove item"
      >
        <FiTrash2 size={18} />
      </button>
    </div>
  );
}

export default CartItem;
