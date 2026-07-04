import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { createOrder } from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../../components/Button/Button';
import './Checkout.css';

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, totalPrice, clearCart } = useCart();

  // Form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState(null);

  // Redirect if cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container checkout-empty">
          <h2>Nothing to checkout</h2>
          <p>Your cart is empty. Add some pizzas first!</p>
          <Button onClick={() => navigate('/menu')}>Go to Menu</Button>
        </div>
      </div>
    );
  }

  // Basic form validation
  function isFormValid() {
    return (
      customerName.trim().length >= 2 &&
      customerPhone.trim().length >= 7 &&
      customerAddress.trim().length >= 5
    );
  }

  // Handle placing the order
  async function handlePlaceOrder(e) {
    e.preventDefault();

    if (!isFormValid()) return;

    try {
      setIsSubmitting(true);
      setOrderError(null);

      // Build order data for the API
      const orderData = {
        customer: customerName.trim(),
        phone: customerPhone.trim(),
        address: customerAddress.trim(),
        priority: false,
        cart: cartItems.map((item) => ({
          pizzaId: item.pizza.id,
          name: item.pizza.name,
          quantity: item.quantity,
          unitPrice: item.pizza.unitPrice,
          totalPrice: item.pizza.unitPrice * item.quantity,
        })),
      };

      await createOrder(orderData);

      // Order placed successfully
      clearCart();
      navigate('/');
      alert('🍕 Order placed successfully! Thank you for choosing Chezzy!');
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-layout">
          {/* Customer form */}
          <form className="checkout-form" onSubmit={handlePlaceOrder}>
            <h3>Your Details</h3>

            <div className="form-group">
              <label htmlFor="customerName">Full Name</label>
              <input
                id="customerName"
                type="text"
                placeholder="John Doe"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="customerPhone">Phone Number</label>
              <input
                id="customerPhone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="customerAddress">Delivery Address</label>
              <textarea
                id="customerAddress"
                placeholder="123 Pizza Street, Apt 4B, New York, NY 10001"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                rows={3}
                required
              />
            </div>

            {orderError && (
              <p className="checkout-error">{orderError}</p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={!isFormValid() || isSubmitting}
            >
              {isSubmitting ? 'Placing Order...' : `Place Order — ${formatPrice(totalPrice)}`}
            </Button>
          </form>

          {/* Order summary */}
          <aside className="checkout-summary">
            <h3>Order Summary</h3>
            <ul className="checkout-items">
              {cartItems.map((item) => (
                <li key={item.pizza.id} className="checkout-item">
                  <span>
                    {item.quantity}× {item.pizza.name}
                  </span>
                  <span>{formatPrice(item.pizza.unitPrice * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="checkout-total">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
